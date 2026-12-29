"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { getSprint } from "@/content/registry";
import { CHEAT_CARDS, CHEAT_GROUPS, type CheatCard } from "@/content/sprints/s05-shop/cheatsheet";
import { cardKey, cardState, type CardState, cheatProgress, encodeCard, type LessonMistake, lessonMistakes, needsReview } from "@/lib/cheatsheet";
import { useStore } from "@/lib/progress";
import { Inline, normalize } from "./FillTable";
import { useLiveSync, useRemoteTicket } from "./live/LiveContext";
import { Markdown } from "./Markdown";

const SPRINT = "shop";
type View = { tab: "all" | "review"; group: number; open: string[]; drafts: Record<string, string> };

/**
 * The whole course as a puzzle: fill a piece correctly and it locks into place; click it for an example and the
 * reason. "忘記了" goes straight to the explanation. Wrong or forgotten pieces, plus wrong answers from the
 * lessons, collect on the review tab until the student passes them again.
 */
export function CheatSheet({ answers, onAnswer }: { answers: Record<string, string>; onAnswer: (id: string, text: string) => void }) {
  const store = useStore();
  const remote = useRemoteTicket();
  const [v, setV] = useState<View>({ tab: "all", group: 0, open: [], drafts: {} });
  useLiveSync("cheat", v, setV);

  // The student's browser knows their lesson answers; the teacher's copy receives the list.
  const [mistakes, setMistakes] = useState<LessonMistake[]>([]);
  useLiveSync("cheat-mistakes", mistakes, setMistakes);
  useEffect(() => {
    if (!remote) setMistakes(lessonMistakes(store, getSprint(SPRINT)!));
  }, [store, remote]);

  const p = cheatProgress(answers);
  const openMistakes = mistakes.filter((m) => answers[`cs:done:${m.key}`] !== "1");
  const review = CHEAT_CARDS.filter((c) => needsReview(cardState(answers, c.id)));
  const save = (id: string, s: CardState) => onAnswer(cardKey(id), encodeCard(s));
  const retry = (id: string, extra: Partial<View> = {}) => {
    save(id, { ...cardState(answers, id), locked: false, retest: true });
    setV((x) => ({ ...x, ...extra, open: x.open.filter((o) => o !== id), drafts: { ...x.drafts, [id]: "" } }));
  };
  const toggle = (id: string, on?: boolean) =>
    setV((x) => ({ ...x, open: (on ?? !x.open.includes(id)) ? [...x.open.filter((o) => o !== id), id] : x.open.filter((o) => o !== id) }));

  const piece = (c: CheatCard) => {
    const s = cardState(answers, c.id);
    return (
      <Piece
        key={c.id}
        c={c}
        s={s}
        open={v.open.includes(c.id)}
        draft={v.drafts[c.id] ?? ""}
        onDraft={(t) => setV((x) => ({ ...x, drafts: { ...x.drafts, [c.id]: t } }))}
        onTry={(t) => {
          const ok = c.a.some((a) => normalize(a) === normalize(t));
          save(c.id, !ok ? { ...s, miss: s.miss + 1, retest: false } : s.retest ? { locked: true, miss: 0, forgot: false, retest: false } : { ...s, locked: true });
          if (ok) toggle(c.id, false);
          return ok;
        }}
        onForgot={() => {
          save(c.id, { ...s, forgot: true, retest: false });
          toggle(c.id, true);
        }}
        onToggle={() => toggle(c.id)}
        onRetry={() => retry(c.id)}
      />
    );
  };

  const inGroup = CHEAT_CARDS.filter((c) => c.g === v.group + 1);
  const groupLocked = (g: number) => CHEAT_CARDS.filter((c) => c.g === g + 1 && cardState(answers, c.id).locked).length;
  const groupTotal = (g: number) => CHEAT_CARDS.filter((c) => c.g === g + 1).length;
  const reviewCount = review.length + openMistakes.length;

  return (
    <div className="cheat">
      <div className="cheat-top">
        <h1>考點拼圖</h1>
        <div className="row" role="tablist" aria-label="考點拼圖">
          <button role="tab" aria-selected={v.tab === "all"} className={`btn${v.tab === "all" ? " primary" : ""}`} onClick={() => setV({ ...v, tab: "all" })}>全部 {p.locked}/{p.total}</button>
          <button role="tab" aria-selected={v.tab === "review"} className={`btn${v.tab === "review" ? " primary" : ""}`} onClick={() => setV({ ...v, tab: "review" })}>要複習 {reviewCount}</button>
        </div>
      </div>

      {v.tab === "all" ? (
        <>
          <p className="muted">填對就會嵌進去，不能再改。點嵌好的拼圖可以看例子。想不起來就按「忘記了」。</p>
          <div className="cheat-groups">
            {CHEAT_GROUPS.map((g, i) => (
              <button key={g} className={`btn small${i === v.group ? " primary" : ""}`} aria-pressed={i === v.group} onClick={() => setV({ ...v, group: i })}>
                {groupLocked(i) === groupTotal(i) ? "✓ " : ""}{g} <span className="small">{groupLocked(i)}/{groupTotal(i)}</span>
              </button>
            ))}
          </div>
          <div className="cheat-grid">{inGroup.map(piece)}</div>
          {v.group < CHEAT_GROUPS.length - 1 && (
            <div className="step-next-row"><button className="btn" onClick={() => setV({ ...v, group: v.group + 1 })}>下一組：{CHEAT_GROUPS[v.group + 1]} →</button></div>
          )}
        </>
      ) : reviewCount === 0 ? (
        <p className="muted">目前沒有要複習的。填錯、按「忘記了」，或各關答錯的題目，都會自動整理到這裡。</p>
      ) : (
        <>
          {review.length > 0 && (
            <>
              <h2>不熟的考點（{review.length}）</h2>
              <p className="muted">看完說明，按「再考一次」。這次一次就填對，才會從這裡消失。</p>
              {CHEAT_GROUPS.map((g, i) => {
                const list = review.filter((c) => c.g === i + 1);
                return list.length > 0 && (
                  <Fragment key={g}>
                    <h3>{g}</h3>
                    <div className="cheat-review">
                      {list.map((c) => {
                        const s = cardState(answers, c.id);
                        return (
                          <div key={c.id} className="cheat-row">
                            <div className="row" style={{ justifyContent: "space-between" }}>
                              <strong><Inline text={c.ask} /></strong>
                              <span className="small muted">{[s.miss > 0 && `填錯 ${s.miss} 次`, s.forgot && "忘記過"].filter(Boolean).join("、")}</span>
                            </div>
                            <PieceCode c={c} filled />
                            <Explain c={c} />
                            <button className="btn small" onClick={() => retry(c.id, { tab: "all", group: c.g - 1 })}>再考一次</button>
                          </div>
                        );
                      })}
                    </div>
                  </Fragment>
                );
              })}
            </>
          )}
          {openMistakes.length > 0 && (
            <>
              <h2>各關答錯的題目（{openMistakes.length}）</h2>
              <div className="cheat-review">
                {openMistakes.map((m) => (
                  <div key={m.key} className="cheat-row">
                    <div className="row" style={{ justifyContent: "space-between" }}>
                      <strong><Inline text={m.question} /></strong>
                      {remote ? <span className="small muted">{m.lesson}</span> : <Link className="small" href={`/sprints/${SPRINT}/tickets/${m.ticketId}`}>{m.lesson}</Link>}
                    </div>
                    {m.code && <pre className="console" style={{ color: "var(--text)" }}>{m.code}</pre>}
                    <p>正確答案：<Inline text={m.answer} /></p>
                    {m.explain && <Markdown>{m.explain}</Markdown>}
                    <button className="btn small" onClick={() => onAnswer(`cs:done:${m.key}`, "1")}>我會了</button>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

/** The code with its gap: an empty slot, or the piece in place. */
function PieceCode({ c, filled }: { c: CheatCard; filled: boolean }) {
  return (
    <pre className="cheat-code">
      {c.code.split("▢").map((t, i) => (
        <Fragment key={i}>{i > 0 && <span className={`slot${filled ? " in" : ""}`}>{filled ? c.a[0] : "?"}</span>}{t}</Fragment>
      ))}
    </pre>
  );
}

function Explain({ c }: { c: CheatCard }) {
  const needsCup = /\b(Hot)?Cup\b/.test(c.ex);
  return (
    <div className="cheat-explain">
      <Markdown>{c.why}</Markdown>
      <div className="small muted">例子{needsCup ? "（Cup、HotCup 是第 6、10 關寫的）" : ""}</div>
      <pre className="console" style={{ color: "var(--text)" }}>{c.decl ? `${c.decl}\n\n${c.ex}` : c.ex}</pre>
      <div className="small muted">結果</div>
      <pre className="console" style={{ color: "var(--text)" }}>{c.err === "compile" ? "不能編譯" : c.err ? `執行時出錯：${c.err}` : c.out}</pre>
    </div>
  );
}

function Piece({ c, s, open, draft, onDraft, onTry, onForgot, onToggle, onRetry }: {
  c: CheatCard;
  s: CardState;
  open: boolean;
  draft: string;
  onDraft: (t: string) => void;
  onTry: (t: string) => boolean;
  onForgot: () => void;
  onToggle: () => void;
  onRetry: () => void;
}) {
  const [wrong, setWrong] = useState("");
  const [snap, setSnap] = useState(false);
  const wasLocked = useRef(s.locked);
  useEffect(() => {
    if (s.locked && !wasLocked.current) setSnap(true);
    if (!s.locked) setSnap(false);
    wasLocked.current = s.locked;
  }, [s.locked]);

  const attempt = (t: string) => {
    if (!t.trim()) return;
    setWrong(onTry(t) ? "" : t);
  };

  if (s.locked) {
    return (
      <div className={`piece locked${snap ? " snap" : ""}${open ? " open" : ""}`}>
        <button className="piece-face" onClick={onToggle} aria-expanded={open}>
          <span className="piece-ask"><Inline text={c.ask} /></span>
          <PieceCode c={c} filled />
          <span className="small">{open ? "收起 ▲" : "看例子 ▼"}</span>
        </button>
        {open && <><Explain c={c} /><button className="btn small ghost" onClick={onRetry}>拿下來再考一次</button></>}
      </div>
    );
  }
  return (
    <div className={`piece${open ? " open" : ""}`}>
      <span className="piece-ask"><Inline text={c.ask} /></span>
      <PieceCode c={c} filled={false} />
      {c.opts ? (
        <div className="row">{c.opts.map((o) => <button key={o} className="btn small" onClick={() => attempt(o)}>{o}</button>)}</div>
      ) : (
        <form className="row" onSubmit={(e) => { e.preventDefault(); attempt(draft); }}>
          <input type="text" value={draft} onChange={(e) => { onDraft(e.target.value); setWrong(""); }} aria-label={`填空：${c.ask}`} spellCheck={false} autoCapitalize="none" autoComplete="off" />
          <button className="btn small primary" type="submit" disabled={!draft.trim()}>嵌進去</button>
        </form>
      )}
      <div className="row">
        <button className="btn small ghost" onClick={open ? onToggle : onForgot}>{open ? "收起說明" : "忘記了"}</button>
        {wrong && <span className="small piece-wrong" role="status">「{wrong}」嵌不進去，再試一次</span>}
      </div>
      {open && <><div className="small">答案：<code>{c.a[0]}</code>。看完收起來，自己填一次。</div><Explain c={c} /></>}
    </div>
  );
}

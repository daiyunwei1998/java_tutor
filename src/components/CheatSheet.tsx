"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getSprint } from "@/content/registry";
import { CHEAT_CARDS, CHEAT_GROUPS, type CheatCard } from "@/content/sprints/s05-shop/cheatsheet";
import { cardKey, cardState, type CardState, cheatProgress, encodeCard, type LessonMistake, lessonMistakes, needsReview } from "@/lib/cheatsheet";
import { useStore } from "@/lib/progress";
import { CHAPTER_LOOK, CheatPoster } from "./CheatPoster";
import { Inline, normalize } from "./FillTable";
import { useLiveSync, useRemoteTicket } from "./live/LiveContext";
import { Markdown } from "./Markdown";

const SPRINT = "shop";
/** sel = the open line; help = its explanation is showing; wrong = the last answer that was not right. */
type View = { tab: "all" | "review"; sel: string | null; draft: string; wrong: string; help: boolean };

/**
 * The whole course on one sheet. An unfilled line shows a question and a gap; a right answer locks it into its
 * finished form; open it for an example and the reason. "忘記了" goes straight to the explanation. Wrong or
 * forgotten lines, plus wrong answers from the problems, collect on the review tab until the student gets them right.
 */
export function CheatSheet({ answers, onAnswer }: { answers: Record<string, string>; onAnswer: (id: string, text: string) => void }) {
  const store = useStore();
  const remote = useRemoteTicket();
  const [v, setV] = useState<View>({ tab: "all", sel: null, draft: "", wrong: "", help: false });
  useLiveSync("cheat", v, setV);

  // The student's browser knows their answers in the problems; the teacher's copy receives the list.
  const [mistakes, setMistakes] = useState<LessonMistake[]>([]);
  useLiveSync("cheat-mistakes", mistakes, setMistakes);
  useEffect(() => {
    if (!remote) setMistakes(lessonMistakes(store, getSprint(SPRINT)!));
  }, [store, remote]);

  const p = cheatProgress(answers);
  // Only the lines' own entries matter to the sheet, so typing elsewhere does not redraw it.
  const code = CHEAT_CARDS.map((c) => answers[cardKey(c.id)] ?? "").join("|");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const states = useMemo(() => Object.fromEntries(CHEAT_CARDS.map((c) => [c.id, cardState(answers, c.id)])), [code]);
  const openMistakes = mistakes.filter((m) => answers[`cs:done:${m.key}`] !== "1");
  const review = CHEAT_CARDS.filter((c) => needsReview(states[c.id]));
  const reviewCount = review.length + openMistakes.length;
  const save = (id: string, s: CardState) => onAnswer(cardKey(id), encodeCard(s));

  const select = useCallback((id: string | null) => setV((x) => ({ ...x, tab: "all", sel: id, draft: "", wrong: "", help: false })), []);
  const retry = (id: string) => {
    save(id, { ...states[id], locked: false, retest: true });
    select(id);
  };
  const card = CHEAT_CARDS.find((c) => c.id === v.sel);
  /** The next unfilled line: the rest of this chapter first, then the other chapters in order. */
  const next = useMemo(() => {
    if (!card) return undefined;
    const order = [...CHEAT_CARDS].sort((a, b) => a.g - b.g);
    const at = order.indexOf(card);
    return [...order.slice(at + 1), ...order.slice(0, at)].find((c) => !states[c.id].locked);
  }, [card, states]);
  const attempt = (c: CheatCard, text: string) => {
    if (!text.trim()) return;
    const s = states[c.id];
    const ok = c.a.some((a) => normalize(a) === normalize(text));
    save(c.id, !ok ? { ...s, miss: s.miss + 1, retest: false } : s.retest ? { locked: true, miss: 0, forgot: false, retest: false } : { ...s, locked: true });
    setV((x) => ({ ...x, wrong: ok ? "" : text, help: ok ? false : x.help }));
  };

  return (
    <div className="cheat">
      <div className="cheat-top">
        <h1>Unit 1–10 Cheatsheet</h1>
        <div className="cheat-bar" role="img" aria-label={`填好 ${p.locked} 條，共 ${p.total} 條`}><span style={{ width: `${(p.locked / p.total) * 100}%` }} /></div>
        <div className="row" role="tablist" aria-label="Cheatsheet">
          <button role="tab" aria-selected={v.tab === "all"} className={`btn${v.tab === "all" ? " primary" : ""}`} onClick={() => setV({ ...v, tab: "all" })}>整張 {p.locked}/{p.total}</button>
          <button role="tab" aria-selected={v.tab === "review"} className={`btn${v.tab === "review" ? " primary" : ""}`} onClick={() => setV({ ...v, tab: "review" })}>要複習 {reviewCount}</button>
        </div>
      </div>

      {v.tab === "all" ? (
        <div className="cheat-main">
          <CheatPoster states={states} selected={v.sel} onSelect={select} />
          {card && (
            <LineCard
              key={card.id}
              c={card}
              s={states[card.id]}
              v={v}
              onDraft={(draft) => setV((x) => ({ ...x, draft, wrong: "" }))}
              onTry={(t) => attempt(card, t)}
              onHelp={(help) => {
                if (help) save(card.id, { ...states[card.id], forgot: true, retest: false });
                setV((x) => ({ ...x, help }));
              }}
              onRetry={() => retry(card.id)}
              onNext={next ? () => select(next.id) : undefined}
              onClose={() => select(null)}
            />
          )}
        </div>
      ) : (
        <div className="cheat-list" data-live-scroll="cheat-list">
          {reviewCount === 0 ? (
        <p className="muted">目前沒有要複習的。填錯、按「忘記了」，或各題答錯的題目，都會自動整理到這裡。</p>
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
                        const s = states[c.id];
                        return (
                          <div key={c.id} className="cheat-row">
                            <div className="row" style={{ justifyContent: "space-between" }}>
                              <strong><Inline text={c.ask} /></strong>
                              <span className="small muted">{[s.miss > 0 && `填錯 ${s.miss} 次`, s.forgot && "忘記過"].filter(Boolean).join("、")}</span>
                            </div>
                            <PieceCode c={c} filled />
                            <Explain c={c} />
                            <button className="btn small" onClick={() => retry(c.id)}>再考一次</button>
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
              <h2>各題答錯的題目（{openMistakes.length}）</h2>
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
      <div className="small muted">例子{needsCup ? "（Cup 是有 flavor 和 ml 的 class，HotCup 多一個 temp）" : ""}</div>
      <pre className="console" style={{ color: "var(--text)" }}>{c.decl ? `${c.decl}\n\n${c.ex}` : c.ex}</pre>
      <div className="small muted">結果</div>
      <pre className="console" style={{ color: "var(--text)" }}>{c.err === "compile" ? "不能編譯" : c.err ? `執行時出錯：${c.err}` : c.out}</pre>
    </div>
  );
}

/** The open line: the question and its gap, or the finished line with its example and reason. */
function LineCard({ c, s, v, onDraft, onTry, onHelp, onRetry, onNext, onClose }: {
  c: CheatCard;
  s: CardState;
  v: View;
  onDraft: (t: string) => void;
  onTry: (t: string) => void;
  onHelp: (on: boolean) => void;
  onRetry: () => void;
  onNext?: () => void;
  onClose: () => void;
}) {
  const look = CHAPTER_LOOK[c.g - 1];
  const nextBtn = useRef<HTMLButtonElement>(null);
  const wasLocked = useRef(s.locked);
  useEffect(() => {
    if (s.locked && !wasLocked.current) nextBtn.current?.focus(); // Enter goes on to the next line
    wasLocked.current = s.locked;
  }, [s.locked]);
  return (
    <aside className="pcard" aria-label={c.ask} style={{ "--on": look.on, "--off": look.off, "--deep": look.deep } as React.CSSProperties} data-live-scroll="pcard">
      <header>
        <span>{look.icon} {CHEAT_GROUPS[c.g - 1]}</span>
        <button onClick={onClose} aria-label="關閉">✕</button>
      </header>
      <div className="pcard-body">
        <h2><Inline text={c.ask} /></h2>
        <PieceCode c={c} filled={s.locked} />
        {s.locked ? (
          <>
            <p className="pcard-ok">✓ {c.note}</p>
            <Explain c={c} />
            <div className="row">
              {onNext && <button ref={nextBtn} className="btn primary" onClick={onNext}>下一條 →</button>}
              <button className="btn ghost" onClick={onRetry}>再考一次</button>
            </div>
          </>
        ) : (
          <>
            {c.opts ? (
              <div className="row">{c.opts.map((o) => <button key={o} className="btn" onClick={() => onTry(o)}>{o}</button>)}</div>
            ) : (
              <form className="row" onSubmit={(e) => { e.preventDefault(); onTry(v.draft); }}>
                <input type="text" autoFocus value={v.draft} onChange={(e) => onDraft(e.target.value)} aria-label="填這一格" placeholder="? 要填什麼" spellCheck={false} autoCapitalize="none" autoComplete="off" />
                <button className="btn primary" type="submit" disabled={!v.draft.trim()}>填進去</button>
              </form>
            )}
            {v.wrong && <p className="piece-wrong" role="status">「{v.wrong}」不對，再想一下</p>}
            <div className="row">
              <button className="btn ghost" onClick={() => onHelp(!v.help)}>{v.help ? "收起說明" : "忘記了，看說明"}</button>
              {onNext && <button className="btn ghost" onClick={onNext}>先跳過</button>}
            </div>
            {v.help && <><p>答案：<code>{c.a[0]}</code>。看完收起來，自己填一次。</p><Explain c={c} /></>}
          </>
        )}
      </div>
    </aside>
  );
}

"use client";

import { Fragment, useState } from "react";
import type { LessonBlock } from "@/content/types";
import { normalize } from "./FillTable";
import { useLiveSync } from "./live/LiveContext";
import { Markdown } from "./Markdown";

type Cloze = Extract<LessonBlock, { type: "cloze" }>;
type Anatomy = Extract<LessonBlock, { type: "anatomy" }>;
const accepted = (a: string | string[]) => (Array.isArray(a) ? a : [a]);
const right = (a: string | string[], v: string) => accepted(a).some((x) => normalize(x) === normalize(v));

/**
 * Code with blanks (▢). Each blank has a question. Enter or leaving the blank checks it: right locks it, wrong stays
 * open and can then show the answer. Saved in the ticket's answers: `<id>:<k>` = text, `<id>:<k>:c` = text last
 * checked, `<id>:miss` = blanks that were ever wrong (listed for review on the cheat sheet).
 */
export function ClozeCard({ block, answers, onAnswer }: { block: Cloze; answers: Record<string, string>; onAnswer: (id: string, text: string) => void }) {
  const val = (k: number) => answers[`${block.id}:${k}`] ?? "";
  const checked = (k: number) => val(k).trim() !== "" && answers[`${block.id}:${k}:c`] === val(k);
  const ok = (k: number) => checked(k) && right(block.blanks[k].a, val(k));
  const bad = (k: number) => checked(k) && !right(block.blanks[k].a, val(k));
  const done = block.blanks.every((_, k) => ok(k));
  function check(k: number) {
    if (!val(k).trim() || checked(k)) return;
    onAnswer(`${block.id}:${k}:c`, val(k));
    if (!right(block.blanks[k].a, val(k))) {
      const missed = new Set((answers[`${block.id}:miss`] ?? "").split(",").filter(Boolean)).add(String(k));
      onAnswer(`${block.id}:miss`, [...missed].join(","));
    }
  }
  function show(k: number) {
    const a = accepted(block.blanks[k].a)[0];
    onAnswer(`${block.id}:${k}`, a);
    onAnswer(`${block.id}:${k}:c`, a);
  }
  let n = 0;
  return (
    <div className="predict cloze">
      {block.title && <div style={{ fontWeight: 600 }}>{block.title}</div>}
      <div className="cloze-grid">
        <pre className="cloze-code">
          {block.code.split("\n").map((line, i) => (
            <div key={i}>
              {line.split("▢").map((part, p, all) => {
                if (p === all.length - 1) return <Fragment key={p}>{part || (all.length === 1 ? " " : "")}</Fragment>;
                const k = n++;
                return (
                  <Fragment key={p}>
                    {part}
                    {ok(k) ? (
                      <b className="cloze-ok">{val(k)}</b>
                    ) : (
                      <span className="cloze-blank">
                        <sup>{k + 1}</sup>
                        <input
                          type="text"
                          value={val(k)}
                          className={bad(k) ? "bad" : ""}
                          onChange={(e) => onAnswer(`${block.id}:${k}`, e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && check(k)}
                          onBlur={() => check(k)}
                          aria-label={`第 ${k + 1} 格：${block.blanks[k].ask}`}
                          spellCheck={false}
                          autoCapitalize="none"
                          autoComplete="off"
                          style={{ width: `${Math.max(accepted(block.blanks[k].a)[0].length, val(k).length, 4) + 3}ch` }}
                        />
                      </span>
                    )}
                  </Fragment>
                );
              })}
            </div>
          ))}
        </pre>
        <ol className="cloze-asks">
          {block.blanks.map((b, k) => (
            <li key={k} className={ok(k) ? "ok" : bad(k) ? "bad" : ""}>
              {b.ask}
              {ok(k) && " ✓"}
              {bad(k) && <> <button className="btn small ghost" onClick={() => show(k)}>看答案</button></>}
            </li>
          ))}
        </ol>
      </div>
      {done && block.explain && <div className="callout"><Markdown>{block.explain}</Markdown></div>}
    </div>
  );
}

/** One piece of code, asked about part by part: the part in question is lit. Choices are saved as predictions `<id>:<k>`. */
export function AnatomyCard({ block, predictions, onPredict }: { block: Anatomy; predictions: Record<string, number>; onPredict: (id: string, choice: number) => void }) {
  const first = block.parts.findIndex((_, k) => predictions[`${block.id}:${k}`] === undefined);
  const [at, setAt] = useState(first < 0 ? 0 : first);
  useLiveSync(`anatomy:${block.id}`, at, setAt);
  const part = block.parts[at];
  const chosen = predictions[`${block.id}:${at}`];
  const answered = chosen !== undefined;
  let n = 0;
  return (
    <div className="predict anatomy" data-live-own>
      {block.title && <div style={{ fontWeight: 600 }}>{block.title}</div>}
      <pre className="anatomy-code">
        {block.code.split(/(⟦[^⟧]*⟧)/).map((s, i) => {
          if (!s.startsWith("⟦")) return <Fragment key={i}>{s}</Fragment>;
          const k = n++;
          const seen = predictions[`${block.id}:${k}`] !== undefined;
          return <button key={i} type="button" className={`${k === at ? "on" : ""}${seen ? " seen" : ""}`} onClick={() => setAt(k)} aria-label={`第 ${k + 1} 部分：${s.slice(1, -1)}`}>{s.slice(1, -1)}</button>;
        })}
      </pre>
      <div style={{ fontWeight: 600 }}><Markdown>{`${at + 1}/${block.parts.length}　${part.q}`}</Markdown></div>
      {part.options.map((o, k) => (
        <button key={k} className={`btn opt ${answered ? (k === part.answer ? "correct" : k === chosen ? "wrong" : "") : ""}`} disabled={answered} onClick={() => onPredict(`${block.id}:${at}`, k)}>
          {answered && k === part.answer ? "✓ " : answered && k === chosen ? "✗ " : ""}{o}
        </button>
      ))}
      {answered && (
        <>
          <div className={`callout ${chosen === part.answer ? "" : "warn"}`}><Markdown>{part.explain}</Markdown></div>
          {at < block.parts.length - 1 && <button className="btn primary" onClick={() => setAt(at + 1)}>下一個部分 ▶</button>}
        </>
      )}
    </div>
  );
}

"use client";

import { Fragment } from "react";
import type { FillCell, LessonBlock } from "@/content/types";
import { Markdown } from "./Markdown";

/** Code with some lines highlighted: "look at this line, then answer". */
export function MarkedCode({ code, marks = [] }: { code: string; marks?: number[] }) {
  if (!marks.length) return <pre className="console" style={{ color: "var(--text)" }}>{code}</pre>;
  return (
    <pre className="console marked-code">
      {code.split("\n").map((l, i) => <div key={i} className={marks.includes(i + 1) ? "on" : ""}>{l || " "}</div>)}
    </pre>
  );
}

/** `code` spans only; table cells don't need full Markdown. */
export function Inline({ text }: { text: string }) {
  return <>{text.split("`").map((t, i) => (i % 2 ? <code key={i}>{t}</code> : <Fragment key={i}>{t}</Fragment>))}</>;
}

/** Ignores spaces, a final semicolon and "smart" quotes, so only the Java itself is judged. */
export const normalize = (s: string) =>
  s.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/（/g, "(").replace(/）/g, ")").replace(/，/g, ",").replace(/\s+/g, "").replace(/;$/, "");

const accepted = (c: FillCell) => (Array.isArray(c.a) ? c.a : [c.a]);
export const isRight = (c: FillCell, v: string) => accepted(c).some((a) => normalize(a) === normalize(v));
export const solutionOf = (c: FillCell) => accepted(c)[0];

type Block = Extract<LessonBlock, { type: "fill-table" }>;

/**
 * A fill-in table. After 對答案, right cells lock and wrong ones stay open. Everything is stored in the ticket's
 * answers: `<id>:<row>:<col>` = text, `<id>:ok` = checked, `<id>:miss` = rows that were wrong at any check
 * (listed on the cheat sheet's review page).
 */
export function FillTable({ block, answers, onAnswer }: { block: Block; answers: Record<string, string>; onAnswer: (id: string, text: string) => void }) {
  const checked = answers[`${block.id}:ok`] !== undefined && answers[`${block.id}:ok`] !== "";
  const shown = answers[`${block.id}:show`] === "1";
  const cells = block.rows.flatMap((row, r) => row.flatMap((c, k) => (typeof c === "string" ? [] : [{ r, k, c }])));
  const val = (r: number, k: number) => answers[`${block.id}:${r}:${k}`] ?? "";
  // Which cells were judged, so editing a wrong cell clears its ✗ until the next check.
  const judged = new Set((answers[`${block.id}:ok`] ?? "").split("|"));
  const token = (r: number, k: number) => `${r}:${k}=${normalize(val(r, k))}`;
  const right = cells.filter(({ r, k, c }) => checked && judged.has(token(r, k)) && isRight(c, val(r, k))).length;
  const allRight = right === cells.length;

  function check() {
    const missed = new Set((answers[`${block.id}:miss`] ?? "").split(",").filter(Boolean));
    cells.forEach(({ r, k, c }) => !isRight(c, val(r, k)) && missed.add(String(r)));
    onAnswer(`${block.id}:miss`, [...missed].join(","));
    onAnswer(`${block.id}:ok`, cells.map(({ r, k }) => token(r, k)).join("|"));
  }

  return (
    <div className="predict fill-table">
      {block.title && <strong>{block.title}</strong>}
      {block.code && <MarkedCode code={block.code} marks={block.marks} />}
      <div style={{ overflowX: "auto" }}>
        <table>
          <thead><tr>{block.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
          <tbody>
            {block.rows.map((row, r) => (
              <tr key={r}>
                {row.map((c, k) => {
                  if (typeof c === "string") return <td key={k}><Inline text={c} /></td>;
                  const v = val(r, k);
                  const mark = checked && judged.has(token(r, k)) ? (isRight(c, v) ? "ok" : "bad") : "";
                  const label = `${block.head[k]}，第 ${r + 1} 列`;
                  if (mark === "ok") return <td key={k} className="ok"><code>{solutionOf(c)}</code> ✓</td>;
                  return (
                    <td key={k} className={mark}>
                      {c.opts ? (
                        <select value={v} onChange={(e) => onAnswer(`${block.id}:${r}:${k}`, e.target.value)} aria-label={label}>
                          <option value="">選一個</option>
                          {c.opts.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input type="text" value={v} onChange={(e) => onAnswer(`${block.id}:${r}:${k}`, e.target.value)} aria-label={label} spellCheck={false} autoCapitalize="none" />
                      )}
                      {mark === "bad" && shown && <div className="small">答案：<code>{solutionOf(c)}</code></div>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!allRight && (
        <div className="row">
          <button className="btn small primary" onClick={check}>對答案</button>
          {checked && <span className="small muted">對了 {right}/{cells.length}</span>}
          {checked && !shown && <button className="btn small ghost" onClick={() => onAnswer(`${block.id}:show`, "1")}>看答案</button>}
        </div>
      )}
      {(allRight || shown) && block.explain && <div className="callout"><Markdown>{block.explain}</Markdown></div>}
    </div>
  );
}

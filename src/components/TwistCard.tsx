"use client";

import { Fragment, useState, type ReactNode } from "react";
import data from "@/content/sprints/s05-shop/twists.gen.json";
import type { LessonBlock } from "@/content/types";
import { parseDiagnostics, runJava, type RunResult } from "@/lib/java-runner";
import { useLive, useLiveEvent, useLiveSync } from "./live/LiveContext";

type Twist = NonNullable<Extract<LessonBlock, { type: "predict" }>["twist"]>;
type Vals = Record<string, string>;
type Line = { text: string; k?: string; sig?: boolean; vals?: Vals };
type Part = { title: string; main?: boolean; lines: Line[]; all: Vals };
type Tip = { x: number; y: number; name: string; value: string };
type Outcome = { before?: string; after?: string; bad?: boolean };

const TWISTS = data.twists as unknown as Record<string, Part[]>;
const FILES = data.files as unknown as Record<string, Record<string, string>>;

const cut = (s: string) => (s.length > 22 ? s.slice(0, 21) + "…" : s);

/** "Change one line": the whole method with the change in it, and what every variable holds. From tools/gen-twists.mjs. */
export function TwistCode({ id, twist }: { id: string; twist: Twist }) {
  const parts = TWISTS[id] ?? [];
  const [tip, setTip] = useState<Tip | null>(null);
  return (
    <div className="twist" data-live-own>
      <div className="twist-call"><span>執行</span><code>{twist.run.replace(/; (?=\S)/g, ";\n")}</code></div>
      {parts.map((p, i) => (
        <Fragment key={i}>
          <div className="twist-file">{p.title}</div>
          <pre className="twist-code">
            {outdent(p.lines).map((l, k) => (
              <div key={k} className={`${l.k ?? ""} ${l.vals ? "lab" : ""}`}>
                <span className="gut">{l.k === "del" ? "−" : l.k === "add" ? "+" : " "}</span>
                <span>{paint(l, p.all, setTip)}</span>
              </div>
            ))}
          </pre>
        </Fragment>
      ))}
      {tip && (
        <div className="twist-tip" role="tooltip" style={{ left: tip.x, top: tip.y }}>
          <b>{tip.name}</b> {tip.value}
        </div>
      )}
    </div>
  );
}

/** Runs the original and the changed version and shows both results. */
export function TwistRun({ id, twist, canRun }: { id: string; twist: Twist; canRun: boolean }) {
  const live = useLive();
  const isTeacher = live?.role === "teacher";
  const [out, setOut] = useState<Outcome | null>(null);
  const [running, setRunning] = useState(false);
  useLiveSync(`twist:${id}`, out, setOut);
  useLiveSync(`twist-run:${id}`, running, setRunning);
  // The program always runs on the student's computer; the teacher's button asks for it.
  useLiveEvent<{ id: string }>("twist-run", (d) => {
    if (d.id === id && !isTeacher) void run();
  });

  async function run() {
    if (isTeacher) return live!.send("twist-run", { id });
    if (running) return;
    setRunning(true);
    setOut(null);
    const files = FILES[id.replace(/^sp(\d)-.*/, "SP-$1")];
    const exec = async (change: boolean) => {
      const all: Record<string, string> = { ...files, "Try.java": `import java.util.*;\npublic class Try { public static void main(String[] args) {\n${twist.run}\n} }\n` };
      if (change) all[twist.file] = all[twist.file].replace(twist.from, () => twist.to);
      return runJava({ files: Object.entries(all).map(([path, content]) => ({ path, content })), mode: "run", mainClass: "Try" });
    };
    const before = await exec(false);
    setOut({ before: describe(before) });
    const after = await exec(true);
    setOut({ before: describe(before), after: describe(after), bad: after.status !== "completed" });
    setRunning(false);
  }

  return (
    <div className="twist" data-live-own>
      <div className="row" style={{ marginTop: 10 }}>
        <button className="btn primary" onClick={() => void run()} disabled={!canRun || running}>
          {running ? "執行中…" : "▶ 執行"}
        </button>
        {!canRun && <span className="small muted">先選答案，再執行</span>}
        {running && !out && <span className="small muted">第一次要等 Java 載入，約 10–30 秒</span>}
      </div>
      {out && (
        <div className="twist-out" aria-live="polite">
          <div><span>原本</span><pre>{out.before}</pre></div>
          <div className={out.bad ? "bad" : ""}><span>改成</span><pre>{out.after ?? "…"}</pre></div>
        </div>
      )}
    </div>
  );
}

function describe(r: RunResult): string {
  if (r.status === "compile_error") {
    const d = parseDiagnostics(r.stderr);
    return "不能編譯\n" + (d.length ? d.map((x) => `${x.file} 第 ${x.line} 行：${x.message}`).join("\n") : r.stderr);
  }
  const printed = r.stdout.trimEnd();
  if (r.status === "completed") return printed || "（沒有印出東西，也沒有錯誤）";
  return [printed, r.stderr.trim().split("\n").slice(0, 3).join("\n")].filter(Boolean).join("\n");
}

function outdent(lines: Line[]): Line[] {
  return lines.map((l) => ({ ...l, text: l.text.replace(/^ {4}/, "") }));
}

/** Labels variables: a small value above the name on labelled lines, and the whole history on hover everywhere. */
function paint(line: Line, all: Vals, setTip: (t: Tip | null) => void): ReactNode[] {
  const text = line.text;
  const out: ReactNode[] = [];
  const paren = line.sig ? text.indexOf("(") : -1;
  const ret = line.sig ? text.slice(0, paren).match(/^(\s*(?:(?:public|private|static) )+)(\S+)( \w+)$/) : null;
  let pos = 0;
  if (ret) {
    // The return type decides the answer often enough to stand out.
    out.push(ret[1], <b key="ret" className="ret">{ret[2]}</b>, ret[3]);
    pos = paren;
  }
  const re = /"(?:[^"\\]|\\.)*"|\/\/.*|\bthis\.\w+(?!\w|\()|\b[A-Za-z_]\w*\b/g;
  re.lastIndex = pos;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    const word = m[0];
    const prev = text[m.index - 1];
    const next = text.slice(m.index + word.length);
    if (/^["/]/.test(word) || prev === "." || /^\s*\(/.test(next)) continue;
    // `int[] scores = …` makes a new variable: what the field holds would be the wrong label.
    const declared = m.index > 0 && /[\w>\]]\s+$/.test(text.slice(0, m.index)) && !/\b(return|else|new|instanceof)\s+$/.test(text.slice(0, m.index));
    const key = word in all || word.startsWith("this.") ? word : `this.${word}`;
    if (!(key in all)) continue;
    const local = key in (line.vals ?? {}) && !(declared && !line.sig) ? line.vals![key] : undefined;
    out.push(text.slice(pos, m.index));
    pos = m.index + word.length;
    if (declared && !line.sig && key.startsWith("this.")) {
      out.push(word);
      continue;
    }
    out.push(
      <span
        key={m.index}
        className="tw-var"
        onPointerEnter={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          setTip({ x: Math.min(b.left, window.innerWidth - 320), y: b.bottom + 6, name: key, value: all[key] });
        }}
        onPointerLeave={() => setTip(null)}
      >
        {local !== undefined ? <ruby>{word}<rt>{cut(local)}</rt></ruby> : word}
      </span>,
    );
  }
  out.push(text.slice(pos) || (out.length ? "" : " "));
  return out.map((n, i) => <Fragment key={i}>{n}</Fragment>);
}

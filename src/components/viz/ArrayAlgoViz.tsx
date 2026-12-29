"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArrayAlgoId } from "@/content/types";
import { ALGOS, parseNumbers } from "@/lib/viz/arrayAlgo";
import { useLiveSync } from "../live/LiveContext";
import { CodeLines, Vars } from "./StepControls";

type State = { alg: ArrayAlgoId; i: number; text: string; target: string };
const start = (alg: ArrayAlgoId): State => ({ alg, i: 0, text: ALGOS[alg].sample.join(", "), target: String(ALGOS[alg].sampleTarget ?? "") });

/** Search, sort and delete-in-a-loop, one step at a time, on numbers the student or teacher can change. */
export function ArrayAlgoViz({ algorithms, hideCode = false }: { algorithms: ArrayAlgoId[]; hideCode?: boolean }) {
  const [s, setS] = useState<State>(() => start(algorithms[0]));
  const [playing, setPlaying] = useState(false);
  useLiveSync(`algo:${algorithms[0]}`, s, setS);
  const algo = ALGOS[s.alg];
  const parsed = parseNumbers(s.text);
  const target = Number(s.target) || 0;
  const steps = useMemo(() => {
    const nums = parseNumbers(s.text) ?? ALGOS[s.alg].sample;
    return ALGOS[s.alg].run(ALGOS[s.alg].sorted ? [...nums].sort((x, y) => x - y) : [...nums], target);
  }, [s.alg, s.text, target]);
  const last = steps.length - 1;
  const i = Math.min(s.i, last);
  const cur = steps[i];
  const go = (n: number) => setS((x) => ({ ...x, i: Math.max(0, Math.min(last, n)) }));

  useEffect(() => {
    if (!playing) return;
    if (i >= last) return setPlaying(false);
    const t = setTimeout(() => setS((x) => ({ ...x, i: i + 1 })), 1200);
    return () => clearTimeout(t);
  }, [playing, i, last]);

  return (
    <div data-live-own className="algo">
      {algorithms.length > 1 && (
        <div className="row">
          {algorithms.map((a) => (
            <button key={a} className={`btn small${a === s.alg ? " primary" : ""}`} aria-pressed={a === s.alg} onClick={() => { setPlaying(false); setS(start(a)); }}>{ALGOS[a].label}</button>
          ))}
        </div>
      )}
      <div className="row small">
        <label>數字 <input type="text" value={s.text} onChange={(e) => { setPlaying(false); setS({ ...s, text: e.target.value, i: 0 }); }} aria-label="陣列的數字" style={{ width: 190 }} /></label>
        {algo.target && <label>要找 <input type="text" inputMode="numeric" value={s.target} onChange={(e) => { setPlaying(false); setS({ ...s, target: e.target.value, i: 0 }); }} aria-label="要找的數字" style={{ width: 60 }} /></label>}
        {!parsed && <span style={{ color: "var(--bad)" }}>請填 1 到 8 個整數，用逗號分開</span>}
      </div>
      <div className="algo-cells" role="img" aria-label={`目前的內容：${cur.a.join("、")}`}>
        {cur.a.map((v, k) => (
          <span key={k} className="ms-col">
            <span className={`ms-cell${cur.done.includes(k) ? " sure" : ""}${cur.hot.includes(k) ? " front" : ""}${cur.off.includes(k) ? " used" : ""}`}>{v}</span>
            <span className="small muted">{k}</span>
            <span className="ms-ptr">{Object.entries(cur.ptr).filter(([, p]) => p === k).map(([n]) => n).join(" ")}</span>
          </span>
        ))}
      </div>
      <p className="ms-note" aria-live="polite">{cur.note}</p>
      <div className="step-controls" role="group" aria-label="播放控制">
        <button className="btn small" onClick={() => { setPlaying(false); go(0); }} disabled={i === 0}>⏮ 重來</button>
        <button className="btn small" onClick={() => { setPlaying(false); go(i - 1); }} disabled={i === 0}>◀ 上一步</button>
        <button className="btn small primary" onClick={() => { setPlaying(false); go(i + 1); }} disabled={i === last}>下一步 ▶</button>
        <button className="btn small" onClick={() => { if (i === last) go(0); setPlaying(!playing); }}>{playing ? "⏸ 暫停" : "自動播放"}</button>
        <span className="small muted">{i} / {last}</span>
      </div>
      {!hideCode && <CodeLines lines={algo.code} on={cur.line} />}
      <Vars vars={cur.vars} prev={steps[i - 1]?.vars} />
    </div>
  );
}

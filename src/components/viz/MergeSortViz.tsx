"use client";

import { useEffect, useState } from "react";

/*
 * Two idea-level pictures for merge sort. They group the work level by level to show the idea;
 * the textbook code does the same work depth-first (see the code traces on the same page).
 */

const DATA = [38, 27, 43, 3, 9, 82, 10, 5];

const chunk = (a: number[], size: number) => Array.from({ length: a.length / size }, (_, i) => a.slice(i * size, (i + 1) * size));
/** The values after every block of `size` has been sorted. */
const sortedBlocks = (a: number[], size: number) => chunk(a, size).flatMap((c) => [...c].sort((x, y) => x - y));

function Steps({ step, last, set }: { step: number; last: number; set: (n: number) => void }) {
  return (
    <div className="row">
      <button className="btn small" onClick={() => set(0)} disabled={step === 0}>⏮ Restart</button>
      <button className="btn small" onClick={() => set(step - 1)} disabled={step === 0}>◀ Back</button>
      <button className="btn small primary" onClick={() => set(step + 1)} disabled={step === last}>Next ▶</button>
      <span className="small muted">Step {step + 1} / {last + 1}</span>
    </div>
  );
}

// ---------- the idea: split, then merge ----------

const cell = (v: number | string, key: number, tone = "") => (
  <span key={key} className={`ms-cell ${tone}`}>{v}</span>
);

function Level({ label, groups }: { label: string; groups: number[][] }) {
  return (
    <div className="ms-level">
      <span className="small muted ms-label">{label}</span>
      <div className="ms-groups">
        {groups.map((g, i) => (
          <span key={i} className="ms-group">{g.map((v, k) => cell(v, k))}</span>
        ))}
      </div>
    </div>
  );
}

export function MergeIdea() {
  const [step, setStep] = useState(0);
  const left = sortedBlocks(DATA, 4).slice(0, 4);
  const right = sortedBlocks(DATA, 4).slice(4);
  const result = sortedBlocks(DATA, 8);
  const FIRST_PICK = 6; // steps 0–5 show whole levels; then the last merge goes one number at a time
  const last = FIRST_PICK + DATA.length - 1;
  const taken = Math.max(0, step - FIRST_PICK + 1);
  const usedLeft = result.slice(0, taken).filter((v) => left.includes(v)).length;
  const usedRight = taken - usedLeft;

  const notes = [
    "We want to sort 8 numbers. Merge sort does not try to sort them all at once.",
    "**Split** in half.",
    "Split each half again.",
    "Split until every group has one number. A group of one is already sorted.",
    "Now **merge** neighbours: each pair becomes a sorted group of 2.",
    "Merge again: two sorted groups of 4.",
  ];
  const picked = result[taken - 1];
  const note =
    step < FIRST_PICK
      ? notes[step]
      : step === last
        ? `Take ${picked}. Sorted! Every merge only ever compared the **front** of two sorted groups.`
        : `Compare only the two front numbers. The smaller one, ${picked}, goes down. Which one is next?`;

  return (
    <div className="card ms-card">
      <strong>🧩 The idea: split, then merge</strong>
      <Steps step={step} last={last} set={setStep} />
      <p className="ms-note" aria-live="polite">{note.split("**").map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t))}</p>
      <Level label="start" groups={[DATA]} />
      {step >= 1 && <Level label="split" groups={chunk(DATA, 4)} />}
      {step >= 2 && <Level label="split" groups={chunk(DATA, 2)} />}
      {step >= 3 && <Level label="split" groups={chunk(DATA, 1)} />}
      {step >= 4 && <Level label="merge" groups={chunk(sortedBlocks(DATA, 2), 2)} />}
      {step >= 5 && <Level label="merge" groups={chunk(sortedBlocks(DATA, 4), 4)} />}
      {step >= FIRST_PICK && (
        <div className="ms-level">
          <span className="small muted ms-label">last merge</span>
          <div>
            <div className="ms-groups">
              {[{ a: left, used: usedLeft }, { a: right, used: usedRight }].map(({ a, used }, i) => (
                <span key={i} className="ms-group">{a.map((v, k) => cell(v, k, k < used ? "used" : k === used ? "front" : ""))}</span>
              ))}
            </div>
            <div className="ms-groups" style={{ marginTop: 8 }}>
              <span className="ms-group">{result.map((v, k) => cell(k < taken ? v : "", k, k === taken - 1 ? "front" : ""))}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- the cost: cache locality ----------

const LINE = 2; // ints per cache line in this picture (a real 64-byte line holds 16)
const HALVES = sortedBlocks(DATA, 4); // the input of the last merge
const SORTED = sortedBlocks(DATA, 8);

type Arr = "elements" | "temp";
type Access = { arr: Arr; index: number; line: string; hit: boolean };
type CacheStep = {
  elements: number[];
  temp: (number | null)[];
  move: { from: Arr; fi: number; to: Arr; ti: number; value: number } | null;
  accesses: Access[];
  cache: string[]; // line ids such as "elements:0", one per cache slot
  hits: number;
  misses: number;
};

/** Replays the last merge and the copy back against a small cache that evicts the least recently used line. */
function simulate(slots: number): CacheStep[] {
  const mem = { elements: [...HALVES] as (number | null)[], temp: DATA.map(() => null) as (number | null)[] };
  const cache: string[] = Array(slots).fill("");
  const used: number[] = Array(slots).fill(0);
  let clock = 0;
  let hits = 0;
  let misses = 0;
  const touch = (arr: Arr, index: number): Access => {
    const line = `${arr}:${Math.floor(index / LINE)}`;
    let slot = cache.indexOf(line);
    const hit = slot >= 0;
    if (hit) hits++;
    else {
      misses++;
      slot = used.indexOf(Math.min(...used));
      cache[slot] = line;
    }
    used[slot] = ++clock;
    return { arr, index, line, hit };
  };
  const snap = (move: CacheStep["move"], accesses: Access[]): CacheStep => ({
    elements: [...mem.elements] as number[],
    temp: [...mem.temp],
    move,
    accesses,
    cache: [...cache],
    hits,
    misses,
  });
  const steps = [snap(null, [])];
  const move = (from: Arr, fi: number, to: Arr, ti: number) => {
    const accesses = [touch(from, fi), touch(to, ti)];
    const value = mem[from][fi] as number;
    mem[to][ti] = value;
    steps.push(snap({ from, fi, to, ti, value }, accesses));
  };
  let i = 0;
  let j = 4;
  for (let k = 0; k < DATA.length; k++) {
    const left = j >= 8 || (i < 4 && HALVES[i] < HALVES[j]);
    move("elements", left ? i++ : j++, "temp", k);
  }
  for (let k = 0; k < DATA.length; k++) move("temp", k, "elements", k);
  return steps;
}

const CACHES = [
  { slots: 4, label: "4 lines: elements alone would fit" },
  { slots: 8, label: "8 lines: elements and temp both fit" },
];
const RUNS = CACHES.map((c) => simulate(c.slots));

// drawing positions
const CELL = 60;
const cellX = (i: number) => 96 + i * (CELL + 4) + Math.floor(i / LINE) * 22;
const ROW_Y: Record<Arr, number> = { elements: 168, temp: 288 };
const slotX = (i: number) => 96 + i * 83;
const CACHE_Y = 32;

/** The same step as the algorithm sees it: two sorted halves, the front pointers, and the result. */
function DataView({ run, step }: { run: CacheStep[]; step: number }) {
  const n = DATA.length;
  const half = n / 2;
  const merged = Math.min(step, n); // values written into temp so far
  const copied = Math.max(0, step - n); // values copied back so far
  const fromLeft = run.slice(1, merged + 1).filter((r) => r.move!.fi < half).length;
  const i = fromLeft;
  const j = half + merged - fromLeft;
  const merging = step <= n;

  // what this step's move did, in algorithm terms
  const m = step > 0 && merging ? run[step].move! : null;
  const before = m ? { i: m.fi < half ? i - 1 : i, j: m.fi < half ? j : j - 1 } : null;
  const why = !m
    ? merging
      ? "Both halves are already sorted. Only their front values ever need comparing."
      : "The merge is finished. Now temp is copied back into elements, index by index."
    : before!.i >= half
      ? `The left half is used up, so take ${m.value} from the right.`
      : before!.j >= n
        ? `The right half is used up, so take ${m.value} from the left.`
        : `Compare ${HALVES[before!.i]} (left front) with ${HALVES[before!.j]} (right front): ${m.value} is smaller, so it goes to temp[${m.ti}].`;

  const row = (label: string, values: (number | "")[], from: number, tone: (index: number) => string, pointer: string, at: number) => (
    <div className="ms-part">
      <span className="small muted">{label}</span>
      <span className="ms-group">
        {values.map((v, k) => (
          <span key={k} className="ms-col">
            <span className={`ms-cell ${tone(from + k)}`}>{v}</span>
            <span className="ms-ptr">{from + k === at ? `▲ ${pointer}` : ""}</span>
          </span>
        ))}
      </span>
    </div>
  );

  return (
    <div className="ms-view">
      <strong className="small">1. The data structure: what the algorithm does</strong>
      {merging ? (
        <>
          <div className="ms-groups">
            {row("left half: elements[0..3]", HALVES.slice(0, half), 0, (x) => (x < i ? "used" : x === i ? "front" : ""), "i", i)}
            {row("right half: elements[4..7]", HALVES.slice(half), half, (x) => (x < j ? "used" : x === j ? "front" : ""), "j", j)}
          </div>
          {row("temp (merged result)", SORTED.map((v, k) => (k < merged ? v : "")), 0, (x) => (x === merged - 1 ? "front" : ""), "k", merged)}
        </>
      ) : (
        <>
          {row("temp", SORTED, 0, (x) => (x < copied ? "used" : ""), "next", copied)}
          {row("elements", SORTED.map((v, k) => (k < copied ? v : "")), 0, (x) => (x === copied - 1 ? "front" : ""), "just copied", copied - 1)}
        </>
      )}
      <p className="ms-note" aria-live="polite">{why}</p>
    </div>
  );
}

export function MergeRam() {
  const [pick, setPick] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const run = RUNS[pick];
  const last = run.length - 1;
  const s = run[step];

  useEffect(() => {
    if (!playing) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep(step + 1), 1100);
    return () => clearTimeout(t);
  }, [playing, step, last]);

  const go = (n: number) => {
    setPlaying(false);
    setStep(n);
  };
  const m = s.move;
  const lineName = (id: string) => {
    const [arr, n] = id.split(":");
    return `${arr}[${Number(n) * LINE}..${Number(n) * LINE + 1}]`;
  };
  const note = !m
    ? "The last merge is about to start. The cache is drawn empty. The CPU can only work on data that is in the cache."
    : `${step <= DATA.length ? "Merge" : "Copy back"}: ${m.value} moves from ${m.from}[${m.fi}] to ${m.to}[${m.ti}]. ` +
      s.accesses.map((a) => `${a.arr}[${a.index}] ${a.hit ? "is a HIT" : `is a MISS, so the whole line ${lineName(a.line)} is loaded`}`).join("; ") +
      ".";

  return (
    <div className="card ms-card">
      <strong>🧠 RAM and cache: the last merge, seen two ways</strong>
      <div className="row">
        <span className="small muted">Cache size:</span>
        {CACHES.map((c, i) => (
          <button key={c.slots} className={`btn small${pick === i ? " primary" : ""}`} onClick={() => { setPick(i); go(0); }}>{c.label}</button>
        ))}
      </div>
      <div className="row">
        <Steps step={step} last={last} set={go} />
        <button className="btn small" onClick={() => { if (step >= last) setStep(0); setPlaying(!playing); }}>{playing ? "⏸ Pause" : "⏵ Play"}</button>
      </div>
      <DataView run={run} step={step} />
      <strong className="small">2. The same step in memory: where the bytes travel</strong>
      <p className="small muted">
        In this picture each pair of boxes is one <b>cache line</b> (2 ints loaded together). The pairs are <b>not</b> subarrays being merged.
      </p>
      <p className="ms-note" aria-live="polite">{note}</p>
      <svg className="ms-svg" viewBox="0 0 760 350" role="img" aria-label={note}>
        <defs>
          <marker id="ms-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" className="move-head" /></marker>
          <marker id="ms-load" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" className="load-head" /></marker>
        </defs>
        <text x="8" y={CACHE_Y + 22}>cache</text>
        <text x="8" y={ROW_Y.elements - 28} className="dim">RAM</text>
        <text x="8" y={ROW_Y.elements + 26}>elements</text>
        <text x="8" y={ROW_Y.temp + 26}>temp</text>
        {step <= DATA.length &&
          [{ from: 0, label: "left half" }, { from: 4, label: "right half" }].map(({ from, label }) => {
            const x1 = cellX(from);
            const x2 = cellX(from + 3) + CELL;
            const y = ROW_Y.elements - 8;
            return (
              <g key={label}>
                <path className="half" d={`M${x1} ${y + 5}V${y}H${x2}V${y + 5}`} />
                <text x={(x1 + x2) / 2} y={y - 6} textAnchor="middle" className="dim tiny">{label}</text>
              </g>
            );
          })}

        {s.cache.map((id, i) => {
          const [arr, n] = id.split(":");
          const loaded = s.accesses.some((a) => !a.hit && a.line === id);
          return (
            <g key={i}>
              <rect x={slotX(i)} y={CACHE_Y} width="76" height="36" rx="5" className={`slot ${arr || "empty"}${loaded ? " loaded" : ""}`} />
              {id &&
                [0, 1].map((k) => (
                  <text key={k} x={slotX(i) + 20 + k * 36} y={CACHE_Y + 23} textAnchor="middle">{s[arr as Arr][Number(n) * LINE + k] ?? "·"}</text>
                ))}
              {id && <text x={slotX(i) + 38} y={CACHE_Y - 6} textAnchor="middle" className="dim tiny">{lineName(id)}</text>}
            </g>
          );
        })}

        {(["elements", "temp"] as Arr[]).map((arr) =>
          s[arr].map((v, i) => {
            const a = s.accesses.find((x) => x.arr === arr && x.index === i);
            return (
              <g key={`${arr}${i}`}>
                <rect x={cellX(i)} y={ROW_Y[arr]} width={CELL} height="40" rx="5" className={`slot ${arr}${a ? (a.hit ? " hit" : " miss") : ""}`} />
                <text x={cellX(i) + CELL / 2} y={ROW_Y[arr] + (a ? 19 : 25)} textAnchor="middle">{v ?? ""}</text>
                <text x={cellX(i) + CELL / 2} y={ROW_Y[arr] + 54} textAnchor="middle" className="dim tiny">[{i}]</text>
                {a && <text x={cellX(i) + CELL / 2} y={ROW_Y[arr] + 35} textAnchor="middle" className={a.hit ? "tag-hit" : "tag-miss"}>{a.hit ? "HIT" : "MISS"}</text>}
              </g>
            );
          }),
        )}

        {/* a miss loads a whole line from RAM up into the cache */}
        {s.accesses.filter((a) => !a.hit).map((a) => {
          const first = Math.floor(a.index / LINE) * LINE;
          const slot = s.cache.indexOf(a.line);
          if (slot < 0) return null;
          return <line key={a.line} className="load" x1={cellX(first) + CELL + 2} y1={ROW_Y[a.arr] - 2} x2={slotX(slot) + 38} y2={CACHE_Y + 40} markerEnd="url(#ms-load)" />;
        })}

        {/* the value being moved */}
        {m && (() => {
          const x1 = cellX(m.fi) + CELL / 2;
          const x2 = cellX(m.ti) + CELL / 2;
          const down = ROW_Y[m.to] > ROW_Y[m.from];
          const y1 = down ? ROW_Y[m.from] + 40 : ROW_Y[m.from];
          const y2 = down ? ROW_Y[m.to] : ROW_Y[m.to] + 40;
          return (
            <g key={step}>
              <line className="move" x1={x1} y1={y1} x2={x2} y2={y2} markerEnd="url(#ms-head)" />
              <g className="ms-fly" style={{ "--dx": `${x2 - x1}px`, "--dy": `${y2 - y1}px` } as React.CSSProperties}>
                <circle cx={x1} cy={y1} r="14" />
                <text x={x1} y={y1 + 5} textAnchor="middle">{m.value}</text>
              </g>
            </g>
          );
        })()}
      </svg>
      <p>
        Hits <strong>{s.hits}</strong> · Misses (slow trips to RAM) <strong>{s.misses}</strong>
        <span className="muted small"> · whole run: {run[last].misses} misses in {run[last].hits + run[last].misses} accesses</span>
      </p>
      <p className="small">
        <strong>Locality:</strong> merge sort reads and writes in order, so the neighbour that came in with a line is used soon. The price is <code>temp</code>:
        the same numbers now live in two places, so twice as many lines compete for the cache, and every merge level moves them there and back.
        Switch the cache size and compare the misses.
      </p>
      <p className="small muted">
        Simplified: 2 ints per line, comparisons are not counted, and the least recently used line is replaced. Real caches are far larger, so the same effect shows up with large arrays.
      </p>
    </div>
  );
}

// ---------- the running time: levels × work per level ----------

const COUNTS = [8, 1_000, 1_000_000];
const PER_SECOND = 1e8; // an assumed speed, only to make the counts feel real
const num = (v: number) => v.toLocaleString("en-US");
const duration = (steps: number) => {
  const s = steps / PER_SECOND;
  return s < 0.001 ? "less than 1 ms" : s < 1 ? `about ${Math.round(s * 1000)} ms` : s < 120 ? `about ${Math.round(s)} s` : `about ${Math.round(s / 60)} minutes`;
};

export function MergeTime() {
  const [pick, setPick] = useState(0);
  const n = COUNTS[pick];
  const levels = Math.ceil(Math.log2(n));
  const merge = n * levels;
  const selection = (n * (n - 1)) / 2;

  return (
    <div className="card ms-card">
      <strong>⏱️ Running time: why n log n</strong>
      <p>
        <strong>How many merge levels?</strong> Count how often you can halve n until the groups have size 1: that is log₂ n (rounded up).
        For 8 numbers: 8 → 4 → 2 → 1, so <strong>3 levels</strong>.
      </p>
      <p>
        <strong>How much work per level?</strong> Merging puts every number into its place once, so about <strong>n</strong> steps per level.
      </p>
      <p>Total ≈ n × log₂ n, written <strong>O(n log n)</strong>. Selection sort compares about n × n / 2 pairs, which is <strong>O(n²)</strong>.</p>
      <div className="row">
        <span className="small muted">Try n =</span>
        {COUNTS.map((c, i) => (
          <button key={c} className={`btn small${pick === i ? " primary" : ""}`} onClick={() => setPick(i)}>{num(c)}</button>
        ))}
      </div>
      <table className="ms-table" aria-live="polite">
        <thead>
          <tr><th /><th>Calculation</th><th>Steps (about)</th><th>Time*</th></tr>
        </thead>
        <tbody>
          <tr><th>Merge sort</th><td>{num(n)} × {levels}</td><td>{num(merge)}</td><td>{duration(merge)}</td></tr>
          <tr><th>Selection sort</th><td>{num(n)} × {num(n - 1)} / 2</td><td>{num(selection)}</td><td>{duration(selection)}</td></tr>
        </tbody>
      </table>
      <p className="small muted">*Assuming 100 million steps per second. Real times differ; compare how fast the two rows grow.</p>
    </div>
  );
}

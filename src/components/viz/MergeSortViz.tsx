"use client";

import { useState } from "react";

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

// ---------- the cost: a second array in RAM ----------

const RAM_SIZE = 24;
const ARRAY_AT = 2;
const TEMP_AT = 13;

type RamStep = { elements: number[]; temp: (number | null)[] | null; garbage?: boolean; writing?: "elements" | "temp"; note: string };

const RAM_STEPS: RamStep[] = (() => {
  const steps: RamStep[] = [
    { elements: DATA, temp: null, note: "Before sorting: the 8 ints use 8 × 4 = 32 bytes." },
    { elements: DATA, temp: DATA.map(() => 0), writing: "temp", note: "`int[] temp = new int[n];` asks for a **second** block, just as big. Now 64 bytes." },
  ];
  let elements = DATA;
  let temp: number[] = DATA.map(() => 0);
  for (const size of [2, 4, 8]) {
    temp = sortedBlocks(elements, size);
    steps.push({ elements, temp, writing: "temp", note: `Merge into groups of ${size}: the result is written into \`temp\`, because writing straight into \`elements\` would overwrite numbers not read yet.` });
    elements = temp;
    steps.push({ elements, temp, writing: "elements", note: "Copy it back from `temp` into `elements`." });
  }
  steps.push({ elements, temp, garbage: true, note: "`mergeSort` returns. `temp` is garbage now and Java can reclaim it, but **while sorting** we needed double the space." });
  return steps;
})();

const SIZES = [
  { n: 1_000, label: "1 thousand" },
  { n: 1_000_000, label: "1 million" },
  { n: 500_000_000, label: "500 million" },
];
const LIMIT = 3e9;
const bytes = (b: number) => (b >= 1e9 ? `${b / 1e9} GB` : b >= 1e6 ? `${b / 1e6} MB` : `${b / 1e3} KB`);

export function MergeRam() {
  const [step, setStep] = useState(0);
  const [size, setSize] = useState(0);
  const s = RAM_STEPS[step];
  const need = SIZES[size].n * 4;

  const cells = Array.from({ length: RAM_SIZE }, (_, i) => {
    const e = i - ARRAY_AT;
    const t = i - TEMP_AT;
    if (e >= 0 && e < DATA.length) return { v: s.elements[e], tone: s.writing === "elements" ? "arr front" : "arr" };
    if (s.temp && t >= 0 && t < DATA.length) return { v: s.temp[t], tone: s.garbage ? "used" : s.writing === "temp" ? "tmp front" : "tmp" };
    return { v: "", tone: "free" };
  });
  const inUse = s.temp && !s.garbage ? 64 : 32;

  return (
    <div className="card ms-card">
      <strong>🧠 In RAM: the price of merge sort</strong>
      <Steps step={step} last={RAM_STEPS.length - 1} set={setStep} />
      <p className="ms-note" aria-live="polite">
        {s.note.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((t, i) =>
          t.startsWith("**") ? <strong key={i}>{t.slice(2, -2)}</strong> : t.startsWith("`") ? <code key={i}>{t.slice(1, -1)}</code> : t,
        )}
      </p>
      <div className="ms-ram">
        {cells.map((c, i) => (
          <span key={i} className="ms-slot">
            <span className={`ms-cell ${c.tone}`}>{c.v}</span>
            <span className="ms-addr">{100 + i * 4}</span>
          </span>
        ))}
      </div>
      <div className="row small">
        <span><span className="ms-key arr" /> elements</span>
        <span><span className="ms-key tmp" /> temp</span>
        <span><span className="ms-key free" /> free</span>
        <strong>In use by the arrays: {inUse} bytes</strong>
      </div>

      <h3>Now make it big</h3>
      <p className="small muted">Suppose your program may use at most 3 GB, and you sort this many ints:</p>
      <div className="row">
        {SIZES.map((o, i) => (
          <button key={o.n} className={`btn small${size === i ? " primary" : ""}`} onClick={() => setSize(i)}>{o.label}</button>
        ))}
      </div>
      <div className="ms-bar" role="img" aria-label={`elements ${bytes(need)} plus temp ${bytes(need)}`}>
        {need * 2 >= 1e8 ? (
          <>
            <span className="arr" style={{ width: `${(need / 4e9) * 100}%` }} />
            <span className="tmp" style={{ width: `${(need / 4e9) * 100}%` }} />
          </>
        ) : (
          <span className="arr" style={{ width: 3 }} />
        )}
        <i style={{ left: `${(LIMIT / 4e9) * 100}%` }}>3 GB limit</i>
      </div>
      <p className="ms-note" aria-live="polite">
        elements {bytes(need)} + temp {bytes(need)} = <strong>{bytes(need * 2)}</strong>.{" "}
        {need * 2 > LIMIT
          ? "💥 The data itself fits, but creating temp throws OutOfMemoryError."
          : "It fits."}
      </p>
      <p className="small muted">
        Selection sort and insertion sort rearrange the numbers inside the same array, with only a few extra variables. They are slower on big arrays, but they do not need the second block.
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

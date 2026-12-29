"use client";

import { useState } from "react";
import { useLiveSync } from "../live/LiveContext";

type Item = { id: number; v: string };
type Last = { call: string; sig: string; ret: string; note: string; error?: boolean; before: Item[]; hot: number[] } | null;
type State = { items: Item[]; next: number; index: number; name: string; last: Last };

const NAMES = ["Di", "Bo", "Amy", "Eve"];
const fresh = (): State => ({ items: ["Amy", "Bo", "Cy"].map((v, id) => ({ id, v })), next: 3, index: 1, name: "Di", last: null });

type Op = "add" | "addAt" | "set" | "get" | "removeAt" | "removeObj" | "size";

function apply(s: State, op: Op): State {
  const before = s.items;
  const items = [...before];
  const { index: i, name: v } = s;
  const n = items.length;
  const q = (x: string) => `"${x}"`;
  const done = (call: string, sig: string, ret: string, note: string, hot: number[] = [], next = s.next): State =>
    ({ ...s, items, next, last: { call, sig, ret, note, before, hot } });
  const fail = (call: string, sig: string): State =>
    ({ ...s, last: { call, sig, ret: "沒有回傳", note: `IndexOutOfBoundsException：現在 size() 是 ${n}，沒有位置 ${i} 可以用。清單沒有變。`, error: true, before, hot: [] } });
  const moved = (from: number) => (from < n ? "後面的位置都變了，看箭頭。" : "其他的沒有動。");

  switch (op) {
    case "add":
      items.push({ id: s.next, v });
      return done(`list.add(${q(v)})`, "boolean add(E obj)", "true", `加在最後面，位置 ${n}。`, [s.next], s.next + 1);
    case "addAt": {
      const call = `list.add(${i}, ${q(v)})`, sig = "void add(int index, E obj)";
      if (i > n) return fail(call, sig);
      items.splice(i, 0, { id: s.next, v });
      return done(call, sig, "沒有回傳（void）", `插進位置 ${i}，數量多一個。${moved(i)}`, [s.next], s.next + 1);
    }
    case "set": {
      const call = `list.set(${i}, ${q(v)})`, sig = "E set(int index, E obj)";
      if (i >= n) return fail(call, sig);
      items[i] = { id: s.next, v };
      return done(call, sig, q(before[i].v), "換掉那一格，回傳舊的。數量不變，別人也沒動。", [s.next], s.next + 1);
    }
    case "get": {
      const call = `list.get(${i})`, sig = "E get(int index)";
      if (i >= n) return fail(call, sig);
      return done(call, sig, q(items[i].v), "只是看，清單沒有變。", [items[i].id]);
    }
    case "removeAt": {
      const call = `list.remove(${i})`, sig = "E remove(int index)";
      if (i >= n) return fail(call, sig);
      items.splice(i, 1);
      return done(call, sig, q(before[i].v), `給 int，刪的是位置 ${i}。${moved(i + 1)}`);
    }
    case "removeObj": {
      const at = items.findIndex((x) => x.v === v);
      if (at >= 0) items.splice(at, 1);
      return done(`list.remove(${q(v)})`, "boolean remove(Object obj)", String(at >= 0), at >= 0 ? `給物件，刪掉第一個一樣的（原本在位置 ${at}）。` : "找不到，所以回傳 false，清單沒有變。");
    }
    case "size":
      return done("list.size()", "int size()", String(n), `最後一個的位置是 size() - 1，也就是 ${n - 1}。`);
  }
}

const OPS: { op: Op; label: (s: State) => string }[] = [
  { op: "add", label: (s) => `add("${s.name}")` },
  { op: "addAt", label: (s) => `add(${s.index}, "${s.name}")` },
  { op: "set", label: (s) => `set(${s.index}, "${s.name}")` },
  { op: "get", label: (s) => `get(${s.index})` },
  { op: "removeAt", label: (s) => `remove(${s.index})` },
  { op: "removeObj", label: (s) => `remove("${s.name}")` },
  { op: "size", label: () => "size()" },
];

/** Press a method, see what goes in, what comes back, and which items moved. */
export function ArrayListViz() {
  const [s, setS] = useState<State>(fresh);
  useLiveSync("array-list", s, setS);
  const { last } = s;
  const oldIndex = (id: number) => (last ? last.before.findIndex((x) => x.id === id) : -1);
  const row = (items: Item[], after: boolean) => (
    <div className="algo-cells">
      {items.length === 0 && <span className="muted small">（空的）</span>}
      {items.map((x, k) => {
        const from = after ? oldIndex(x.id) : k;
        const shift = after && last && from >= 0 && from !== k;
        const gone = !after && !s.items.some((y) => y.id === x.id);
        return (
          <span key={x.id} className="ms-col">
            <span className={`ms-cell wide${after && last?.hot.includes(x.id) ? " front" : ""}${gone ? " used" : ""}`}>{x.v}</span>
            <span className="small muted">{shift ? <b style={{ color: "var(--accent)" }}>{from} → {k}</b> : k}</span>
          </span>
        );
      })}
    </div>
  );
  return (
    <div data-live-own className="algo">
      <div className="row small">
        <label>位置{" "}
          <select value={s.index} onChange={(e) => setS({ ...s, index: Number(e.target.value) })}>{[0, 1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}</select>
        </label>
        <label>內容{" "}
          <select value={s.name} onChange={(e) => setS({ ...s, name: e.target.value })}>{NAMES.map((n) => <option key={n}>{n}</option>)}</select>
        </label>
        <button className="btn small ghost" onClick={() => setS(fresh())}>⏮ 重來</button>
      </div>
      <div className="row">
        {OPS.map(({ op, label }) => (
          <button key={op} className="btn small mono" disabled={s.items.length >= 8 && (op === "add" || op === "addAt")} onClick={() => setS(apply(s, op))}>{label(s)}</button>
        ))}
      </div>
      {last && <><div className="small muted">之前</div>{row(last.before, false)}</>}
      <div className="small muted">{last ? "之後" : "現在的 list"}</div>
      {row(s.items, true)}
      <div aria-live="polite">
        {last ? (
          <div className={`callout${last.error ? " warn" : ""}`}>
            <div><code>{last.call}</code></div>
            <div className="small">signature：<code>{last.sig}</code></div>
            <div>回傳：<strong>{last.ret}</strong></div>
            <div>{last.note}</div>
          </div>
        ) : <p className="muted">先猜清單會變怎樣，再按一個方法。</p>}
      </div>
    </div>
  );
}

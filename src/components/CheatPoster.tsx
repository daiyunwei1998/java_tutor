"use client";

import { Fragment, memo, type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CHEAT_CARDS, CHEAT_GROUPS, type CheatCard } from "@/content/sprints/s05-shop/cheatsheet";
import { type CardState, needsReview } from "@/lib/cheatsheet";
import { Inline } from "./FillTable";
import { useLiveSync } from "./live/LiveContext";

/** The poster, left to right: which chapters stand above each other, and how many lines sit side by side in them. */
const BLOCKS = [{ gs: [1, 3], cols: 2 }, { gs: [2], cols: 1 }, { gs: [4, 5, 6], cols: 2 }, { gs: [7, 8], cols: 2 }, { gs: [9, 10], cols: 2 }];
const COL_W = 420;
const BOARD_W = BLOCKS.reduce((n, b) => n + b.cols, 0) * COL_W;

/** Per chapter: icon, main colour, paper colour, dark ink. */
export const CHAPTER_LOOK = [
  { icon: "🧮", on: "#ffc94d", off: "#fff6dc", deep: "#7a4f00" },
  { icon: "🏷️", on: "#ff9e7a", off: "#fff0ea", deep: "#9a3412" },
  { icon: "🚦", on: "#ff8fb1", off: "#ffeff4", deep: "#9d174d" },
  { icon: "🔁", on: "#c9a2ff", off: "#f6f0ff", deep: "#6b21a8" },
  { icon: "🧰", on: "#93b4ff", off: "#eef3ff", deep: "#1e40af" },
  { icon: "🥤", on: "#6fd3f2", off: "#eafaff", deep: "#0e6080" },
  { icon: "🧾", on: "#66ddb3", off: "#e9fbf4", deep: "#0b6b4f" },
  { icon: "🔍", on: "#a9dd6b", off: "#f3fbe8", deep: "#44700f" },
  { icon: "🗓️", on: "#f2de5a", off: "#fffbe0", deep: "#6e5f00" },
  { icon: "☕", on: "#f59bd8", off: "#fff0fa", deep: "#86198f" },
];

const Cells = ({ v, hot = [], idx = false }: { v: string[]; hot?: number[]; idx?: boolean }) => (
  <span className="d-cells">{v.map((x, i) => <span key={i}><b className={hot.includes(i) ? "hot" : ""}>{x}</b>{idx && <small>{i}</small>}</span>)}</span>
);
/** One small picture per chapter. */
const DOODLES: ReactNode[] = [
  <><b className="tag">int</b> <Cells v={["7"]} /> / <Cells v={["2"]} /> → <Cells v={["3"]} hot={[0]} /> <small>小數丟掉</small></>,
  <Cells v={["M", "i", "l", "k", "-", "L"]} idx />,
  <span className="d-eq"><span><b>=</b>存進去</span><span><b>==</b>同一個？</span><span><b>equals</b>內容一樣？</span></span>,
  <><i className="pill">起點</i>→<i className="pill hot">條件？</i>→<i className="pill">做事</i>→<i className="pill">更新</i>↩</>,
  <code><em>double</em> price(<em>int</em> qty, <em>double</em> rate)<br /><small>回傳型別　　參數：幾個、什麼型別</small></code>,
  <><i className="tpl">class Cup 模板</i> new → <i className="obj">tea 300</i><br /><b className="tag">a</b>↗ <b className="tag">c</b>↗ <small>c = a，指向同一個</small></>,
  <><Cells v={["Amy", "Di", "Bo →", "Cy →"]} hot={[1]} /> <small>list.add(1, &quot;Di&quot;)，後面往後移</small></>,
  <><small>選擇</small> <Cells v={["1", "3", "8", "6"]} hot={[0]} /> <small>插入</small> <Cells v={["3", "6", "8", "1"]} hot={[0, 1]} /></>,
  <span className="d-grid"><span><Cells v={["5", "8", "3"]} /><br /><Cells v={["4", "6", "7"]} hot={[2]} /></span><small>g[1][2]：先列再欄</small></span>,
  <><i className="tpl">Cup</i> ← extends <i className="obj">HotCup</i> <small>多一個 temp</small></>,
];

/** Point of the board in the middle of the view, and the zoom: the same on screens of different sizes. */
type Cam = { x: number; y: number; k: number };
const MIN = 0.1;
const MAX = 2;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** All ten chapters on one sheet: drag to move, wheel / pinch / buttons to zoom, click a line to fill it in or read it. */
export function CheatPoster({ states, selected, onSelect }: { states: Record<string, CardState>; selected: string | null; onSelect: (id: string) => void }) {
  const view = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0, bh: 0 });
  const [cam, setCam] = useState<Cam | null>(null);
  const camRef = useRef(cam);
  camRef.current = cam;

  // Live session: both screens look at the same place. Sent at most ten times a second.
  const [shared, setShared] = useState<Cam | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useLiveSync("cheat-cam", shared, (c) => {
    if (!c) return;
    setShared(c);
    setCam(c);
  });
  const move = useCallback((c: Cam) => {
    camRef.current = { x: clamp(c.x, 0, BOARD_W), y: clamp(c.y, 0, board.current!.offsetHeight), k: clamp(c.k, MIN, MAX) };
    setCam(camRef.current);
    timer.current ??= setTimeout(() => {
      timer.current = null;
      setShared(camRef.current);
    }, 100);
  }, []);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  useLayoutEffect(() => {
    const el = view.current!, b = board.current!;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight, bh: b.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(b);
    return () => ro.disconnect();
  }, []);

  const showBox = useCallback((b: { x: number; y: number; w: number; h: number }) => {
    const el = view.current!;
    move({ x: b.x + b.w / 2, y: b.y + b.h / 2, k: Math.min((el.clientWidth - 16) / b.w, (el.clientHeight - 16) / b.h) });
  }, [move]);
  const fit = useCallback(() => showBox({ x: 0, y: 0, w: BOARD_W, h: board.current!.offsetHeight }), [showBox]);
  /** Fills the width with one chapter (on a phone: its first column), starting at its top, so it is readable at once. */
  const showChapter = useCallback((g: number) => {
    const el = view.current!, p = board.current!.querySelector<HTMLElement>(`[data-chapter="${g}"]`)!;
    const w = el.clientWidth < 700 ? Math.min(COL_W, p.offsetWidth) : p.offsetWidth;
    const k = clamp((el.clientWidth - 16) / (w + 16), 0.5, 1.25);
    move({ x: p.offsetLeft + w / 2, y: p.offsetTop + (el.clientHeight / 2 - 10) / k, k });
  }, [move]);

  // First look: the whole sheet on a computer; the first chapter on a phone, where the whole sheet is unreadable.
  useEffect(() => {
    if (camRef.current || !size.w || !size.bh) return;
    if (size.w < 700) showChapter(1);
    else fit();
  }, [size, fit, showChapter]);

  // Keep the open line in view when it is chosen or the side panel changes the width.
  useEffect(() => {
    const c = camRef.current;
    const p = selected && board.current!.querySelector<HTMLElement>(`[data-line="${selected}"]`);
    if (!p || !c || !size.w) return;
    let x = p.offsetWidth / 2, y = p.offsetHeight / 2;
    for (let e: HTMLElement | null = p; e && e !== board.current; e = e.offsetParent as HTMLElement | null) {
      x += e.offsetLeft;
      y += e.offsetTop;
    }
    const mx = Math.max(0, size.w / 2 / c.k - p.offsetWidth / 2 - 8), my = Math.max(0, size.h / 2 / c.k - p.offsetHeight / 2 - 8);
    if (Math.abs(x - c.x) > mx || Math.abs(y - c.y) > my) move({ ...c, x: clamp(c.x, x - mx, x + mx), y: clamp(c.y, y - my, y + my) });
  }, [selected, size, move]);

  /** Zooms around a point of the view, so what is under the pointer stays there. */
  const zoomAt = useCallback((factor: number, clientX?: number, clientY?: number) => {
    const c = camRef.current;
    if (!c) return;
    const r = view.current!.getBoundingClientRect();
    const dx = clientX === undefined ? 0 : clientX - r.left - r.width / 2;
    const dy = clientY === undefined ? 0 : clientY - r.top - r.height / 2;
    const k = clamp(c.k * factor, MIN, MAX);
    move({ x: c.x + dx / c.k - dx / k, y: c.y + dy / c.k - dy / k, k });
  }, [move]);

  useEffect(() => {
    const el = view.current!;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      zoomAt(Math.exp(-clamp(dy, -120, 120) * (e.ctrlKey ? 0.01 : 0.002)), e.clientX, e.clientY);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [zoomAt]);

  // One pointer drags, two pinch. A drag must not also count as a click on the line under it.
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const dragged = useRef(false);
  const start = useRef({ x: 0, y: 0 });
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) {
      dragged.current = false;
      start.current = { x: e.clientX, y: e.clientY };
    }
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    const c = camRef.current;
    if (!prev || !c) return;
    if (!dragged.current) {
      if (pointers.current.size === 1 && Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) < 6) return;
      dragged.current = true;
      view.current!.setPointerCapture(e.pointerId);
    }
    const now = { x: e.clientX, y: e.clientY };
    const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1];
    pointers.current.set(e.pointerId, now);
    if (other) {
      const d0 = Math.hypot(prev.x - other.x, prev.y - other.y);
      if (d0 > 0) zoomAt(Math.hypot(now.x - other.x, now.y - other.y) / d0, (now.x + other.x) / 2, (now.y + other.y) / 2);
    } else move({ ...c, x: c.x - (now.x - prev.x) / c.k, y: c.y - (now.y - prev.y) / c.k });
  };
  const onPointerEnd = (e: React.PointerEvent) => pointers.current.delete(e.pointerId);

  const c = cam ?? { x: 0, y: 0, k: 0.3 };
  return (
    <div className="po">
      <div className="po-bar">
        <div className="po-chapters" aria-label="跳到某一章">
          {CHEAT_GROUPS.map((g, i) => {
            const mine = CHEAT_CARDS.filter((x) => x.g === i + 1);
            const n = mine.filter((x) => states[x.id].locked).length;
            return (
              <button key={g} style={{ "--on": CHAPTER_LOOK[i].on, "--deep": CHAPTER_LOOK[i].deep } as React.CSSProperties} onClick={() => showChapter(i + 1)}>
                {i + 1} {g} <b>{n === mine.length ? "✓" : `${n}/${mine.length}`}</b>
              </button>
            );
          })}
        </div>
        <div className="po-zoom" role="group" aria-label="縮放">
          <button onClick={() => zoomAt(1 / 1.35)} aria-label="縮小">−</button>
          <button className="all" onClick={fit}>看整張</button>
          <button onClick={() => zoomAt(1.35)} aria-label="放大">+</button>
        </div>
      </div>
      <div
        ref={view}
        className="po-view"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={(e) => {
          if (!dragged.current) return;
          e.stopPropagation();
          e.preventDefault();
          dragged.current = false;
        }}
      >
        <div ref={board} className="po-board" style={{ width: BOARD_W, visibility: cam ? "visible" : "hidden", transform: `translate(${size.w / 2 - c.x * c.k}px, ${size.h / 2 - c.y * c.k}px) scale(${c.k})` }}>
          <Sheet states={states} selected={selected} onSelect={onSelect} />
        </div>
      </div>
    </div>
  );
}

/** The sheet itself; not redrawn while it moves. */
const Sheet = memo(function Sheet({ states, selected, onSelect }: { states: Record<string, CardState>; selected: string | null; onSelect: (id: string) => void }) {
  // Lines filled while this page is open get a little "pop"; ones already filled do not.
  const before = useRef(new Set(Object.keys(states).filter((id) => states[id].locked)));
  return (
    <>
      {BLOCKS.map(({ gs, cols }, i) => (
        <div key={i} className="po-col" style={{ flexGrow: cols, "--cols": cols } as React.CSSProperties}>
          {gs.map((g) => {
            const look = CHAPTER_LOOK[g - 1];
            return (
              <section key={g} data-chapter={g} style={{ "--on": look.on, "--off": look.off, "--deep": look.deep } as React.CSSProperties}>
                <h2><span className="n">{g}</span>{CHEAT_GROUPS[g - 1]}<span className="icon" aria-hidden>{look.icon}</span></h2>
                <div className="doodle" aria-hidden>{DOODLES[g - 1]}</div>
                <div className="lines">
                  {CHEAT_CARDS.filter((c) => c.g === g).map((c) => (
                    <Line key={c.id} c={c} s={states[c.id]} open={selected === c.id} fresh={!before.current.has(c.id)} onSelect={onSelect} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ))}
    </>
  );
});

/** Unfilled: the question, then the code with its gap. Filled: one finished cheat sheet line. */
function Line({ c, s, open, fresh, onSelect }: { c: CheatCard; s: CardState; open: boolean; fresh: boolean; onSelect: (id: string) => void }) {
  return (
    <button data-line={c.id} className={`line${s.locked ? ` in${fresh ? " pop" : ""}` : ""}${open ? " open" : ""}`} onClick={() => onSelect(c.id)} aria-pressed={open}>
      {!s.locked && <span className="q"><Inline text={c.ask} /></span>}
      <span className="code">
        {c.code.split("▢").map((t, i) => <Fragment key={i}>{i > 0 && <span className="gap">{s.locked ? c.a[0] : "?"}</span>}{t}</Fragment>)}
      </span>
      {s.locked && <span className="note">{c.note}</span>}
      {needsReview(s) && <span className="again">再看</span>}
    </button>
  );
}

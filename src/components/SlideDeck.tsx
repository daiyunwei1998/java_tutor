"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SLIDES } from "@/content/sprints/s05-shop/slides";
import { Inline } from "./FillTable";
import { useLiveSync } from "./live/LiveContext";
import { Markdown } from "./Markdown";

/** One slide per chapter: the main points and calls on the left, diagrams (or a short example) on the right. */
export function SlideDeck({ renderViz }: { renderViz: (i: number) => ReactNode }) {
  const [at, setAt] = useState(0);
  const [tab, setTab] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useLiveSync("slide", at, setAt);
  useLiveSync("slide-viz", tab, setTab);
  const s = SLIDES[at];
  const firstViz = SLIDES.slice(0, at).reduce((n, x) => n + x.viz.length, 0);
  const v = Math.min(tab, Math.max(0, s.viz.length - 1));
  const go = (n: number) => {
    setAt(Math.max(0, Math.min(SLIDES.length - 1, n)));
    setTab(0);
  };
  const goRef = useRef(go);
  goRef.current = go;
  const atRef = useRef(at);
  atRef.current = at;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select, .algo, .viz")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") goRef.current(atRef.current + 1);
      else if (e.key === "ArrowLeft" || e.key === "PageUp") goRef.current(atRef.current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="deck" ref={root}>
      <div className="deck-nav" data-live-own>
        {SLIDES.map((x, i) => (
          <button key={i} className={i === at ? "on" : ""} aria-current={i === at} onClick={() => go(i)}>{x.title.replace("Unit ", "").replace("　", " ")}</button>
        ))}
      </div>
      <section className="slide" aria-label={s.title}>
        <header>
          <h2>{s.title}</h2>
          <p>{s.big}</p>
        </header>
        <div className="slide-left">
          <ul>{s.points.map((p, i) => <li key={i}><Markdown>{p}</Markdown></li>)}</ul>
          <table>
            <tbody>
              {s.api.map(([c, g, d], i) => (
                <tr key={i}><td><code>{c}</code></td><td>{g && <code>{g}</code>}</td><td><Inline text={d} /></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="slide-right">
          {s.code && <pre className="console" style={{ color: "var(--text)" }}>{s.code}</pre>}
          {s.viz.length > 1 && (
            <div className="row" data-live-own>
              {s.viz.map((x, i) => <button key={i} className={`btn small${i === v ? " primary" : ""}`} aria-pressed={i === v} onClick={() => setTab(i)}>{x.title}</button>)}
            </div>
          )}
          {s.viz.length > 0 && <div key={`${at}-${v}`} className="viz" data-live-clicks>{renderViz(firstViz + v)}</div>}
        </div>
      </section>
      <div className="deck-foot" data-live-own>
        <button className="btn" onClick={() => go(at - 1)} disabled={at === 0}>◀ 上一章</button>
        <span className="muted">{at + 1} / {SLIDES.length}</span>
        <button className="btn primary" onClick={() => go(at + 1)} disabled={at === SLIDES.length - 1}>下一章 ▶</button>
        <button className="btn ghost" onClick={() => (document.fullscreenElement ? document.exitFullscreen() : root.current?.requestFullscreen?.())}>全螢幕</button>
        {s.practice.map((id) => <Link key={id} href={`/sprints/shop/tickets/${id}`} className="btn ghost">練習：第 {id.slice(3)} 題</Link>)}
      </div>
    </div>
  );
}

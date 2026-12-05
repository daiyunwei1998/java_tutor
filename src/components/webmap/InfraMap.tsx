"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Markdown } from "@/components/Markdown";
import { chapterNumber, JOURNEY, MAP_NODES, topicsFor, type MapNode, type MapNodeId } from "@/content/webmap";
import { MapDiagram } from "./MapDiagram";

const byId = Object.fromEntries(MAP_NODES.map((n) => [n.id, n])) as Record<MapNodeId, MapNode>;

/** The full clickable architecture diagram (last chapter). Click a part to see its chapters; ▶ follows one request through the system. */
export function InfraMap({ initial }: { initial?: MapNodeId }) {
  const [selected, setSelected] = useState<MapNodeId>(initial ?? "browser");
  const [step, setStep] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const js = step === null ? null : JOURNEY[step];

  function choose(id: MapNodeId) {
    setSelected(id);
    // The chapter list sits under the map: bring it into view if it is off screen.
    requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }

  useEffect(() => {
    if (!playing || step === null) return;
    if (step >= JOURNEY.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep((s) => (s === null ? 0 : s + 1)), 3200);
    return () => clearTimeout(t);
  }, [playing, step]);

  const visible = new Set(MAP_NODES.map((n) => n.id).filter((id) => id !== "server"));
  const sel = byId[selected];
  const topics = topicsFor(selected);

  return (
    <div className="wm-widget">
      <div className="wm-row" style={{ marginBottom: 10 }}>
        <button className="btn primary" onClick={() => { setStep(0); setPlaying(true); }}>
          ▶ Follow one request
        </button>
        {step !== null && (
          <>
            <button className="btn small" onClick={() => { setPlaying(false); setStep(Math.max(0, step - 1)); }} disabled={step === 0}>◀ Back</button>
            <button className="btn small" onClick={() => { setPlaying(false); setStep(Math.min(JOURNEY.length - 1, step + 1)); }} disabled={step === JOURNEY.length - 1}>Next ▶</button>
            <button className="btn small" onClick={() => setPlaying(!playing)}>{playing ? "⏸ Pause" : "⏵ Play"}</button>
            <button className="btn small ghost" onClick={() => { setPlaying(false); setStep(null); }}>✕ Stop</button>
            <span className="small muted">Step {step + 1} / {JOURNEY.length}</span>
          </>
        )}
        {step === null && <span className="small muted">or click any part of the diagram to see its chapters</span>}
      </div>

      <div className="wm-map-scroll">
        <MapDiagram
          visible={visible}
          selected={selected}
          lit={new Set(js?.nodes ?? [])}
          litEdge={js?.edge ?? null}
          corner={(id) => {
            const n = topicsFor(id).length;
            return n ? `${n} chapter${n === 1 ? "" : "s"}` : undefined;
          }}
          onSelect={choose}
          ariaLabel="Diagram of a web application: browser, DNS, HTTP, web server, API code, login, database and hosting"
        />
      </div>
      {js && (
        <div className="card wm-journey" aria-live="polite">
          <strong>{js.title}</strong>
          <Markdown>{js.note}</Markdown>
          {js.message && <pre>{js.message}</pre>}
        </div>
      )}

      <aside ref={panel} className="card wm-side" aria-live="polite" style={{ marginTop: 14 }}>
        <div className="wm-side-head">
          <div style={{ fontSize: 34 }} aria-hidden>{sel.icon}</div>
          <div>
            <h2>{sel.label}</h2>
            <p className="muted" style={{ margin: "2px 0 0" }}>{sel.blurb}</p>
          </div>
        </div>
        <div className="wm-side-topics">
          {topics.map((t) => (
            <Link key={t.id} href={`/web-map/${t.id}`} className="wm-topic-link">
              <strong>{chapterNumber(t.id)}. {t.title}</strong>
              <div className="small muted">{t.summary}</div>
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
}

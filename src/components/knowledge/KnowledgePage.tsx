"use client";

import Link from "next/link";
import { useState } from "react";
import { getSprint } from "@/content/registry";
import type { KnowledgeSection } from "@/content/types";
import { Markdown } from "@/components/Markdown";
import { MergeIdea, MergeRam, MergeTime } from "@/components/viz/MergeSortViz";
import { TraversalViz } from "@/components/viz/TraversalViz";
import { TraceViewer } from "./TraceViewer";

/** One Knowledge Space topic: a single scrolling page (no panels), text and interactive examples in order. */
export function KnowledgePage({ sprintId, topicId }: { sprintId: string; topicId: string }) {
  const sprint = getSprint(sprintId)!;
  const topics = sprint.knowledge ?? [];
  const idx = topics.findIndex((k) => k.id === topicId);
  const topic = topics[idx];
  const prev = topics[idx - 1];
  const next = topics[idx + 1];

  return (
    <article className="page k-page">
      <p className="muted small" style={{ margin: 0 }}>
        <Link href={`/sprints/${sprint.id}/knowledge`}>← {sprint.tickets.length ? "Knowledge Space" : "Review"} · Sprint {sprint.number}</Link> · {topic.minutes} min
      </p>
      <h1>{topic.title}</h1>
      <p className="muted k-lead">{topic.summary}</p>

      {topic.sections.map((s, i) => {
        switch (s.type) {
          case "markdown":
            return <Markdown key={i}>{s.md}</Markdown>;
          case "callout":
            return (
              <div key={i} className={`callout ${s.tone}`}>
                <Markdown>{s.md}</Markdown>
              </div>
            );
          case "trace":
            return <TraceViewer key={i} trace={s.trace} caption={s.caption} />;
          case "merge-idea":
            return <MergeIdea key={i} />;
          case "merge-ram":
            return <MergeRam key={i} />;
          case "merge-time":
            return <MergeTime key={i} />;
          case "check":
            return <Check key={`${topic.id}-${i}`} {...s} />;
          case "traversal-lab":
            return (
              <div key={i} className="card" style={{ margin: "18px 0" }}>
                <TraversalViz modes={s.modes} rows={s.rows} cols={s.cols} showMemory />
              </div>
            );
        }
      })}

      <nav className="k-pager" aria-label="Topics">
        {prev ? <Link className="btn" href={`/sprints/${sprint.id}/knowledge/${prev.id}`}>← {prev.title}</Link> : <span />}
        {next ? <Link className="btn primary" href={`/sprints/${sprint.id}/knowledge/${next.id}`}>{next.title} →</Link> : <Link className="btn" href={`/sprints/${sprint.id}`}>{sprint.tickets.length ? "Back to the sprint board" : "Back to the lesson list"}</Link>}
      </nav>
    </article>
  );
}

function Check({ question, code, options, answer, explain }: Extract<KnowledgeSection, { type: "check" }>) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="card" style={{ margin: "18px 0", maxWidth: 820 }}>
      <strong>✅ Check: {question}</strong>
      {code && <pre className="console" style={{ marginTop: 8 }}>{code}</pre>}
      <div className="row" style={{ marginTop: 8, flexWrap: "wrap" }}>
        {options.map((o, k) => (
          <button key={k} className={`btn small${picked === k ? (k === answer ? " ok" : " bad") : ""}`} onClick={() => setPicked(k)}>
            {o}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="small" style={{ marginTop: 8 }} aria-live="polite">
          {picked === answer ? "✅ Correct!" : "❌ Not quite. Trace it call by call and try again."} {picked === answer && explain}
        </div>
      )}
    </div>
  );
}

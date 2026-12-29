"use client";

import Link from "next/link";
import { getSprint } from "@/content/registry";
import { useIssuedTickets } from "@/lib/issued";
import { getTicketState, ticketKey, useStore } from "@/lib/progress";
import { cheatProgress } from "@/lib/cheatsheet";

/** A lean sprint's home page: the lessons in order, plus the cheat sheet. */
export function LeanSprint({ sprintId, children }: { sprintId: string; children?: React.ReactNode }) {
  const sprint = getSprint(sprintId)!;
  const store = useStore();
  const tickets = useIssuedTickets(sprint);
  const lessons = tickets.filter((t) => !t.noCode);
  const pages = tickets.filter((t) => t.noCode);
  const state = (id: string) => getTicketState(store, ticketKey(sprintId, id));
  const next = lessons.find((t) => state(t.id).status !== "merged");
  return (
    <div className="page lean-home">
      <h1>{sprint.project.name}</h1>
      <p className="muted">{sprint.project.description}</p>
      <ol className="lean-list">
        {lessons.map((t, i) => {
          const st = state(t.id);
          const done = st.status === "merged";
          return (
            <li key={t.id}>
              <Link href={`/sprints/${sprintId}/tickets/${t.id}`} className={`lean-item${done ? " done" : ""}${t === next ? " next" : ""}`}>
                <span className="n">{done ? "✓" : i + 1}</span>
                <span className="t"><strong>{t.title}</strong><span className="small muted">{t.briefing}</span></span>
                {!done && st.lastTest && <span className="small muted">測試 {st.lastTest.passed}/{st.lastTest.total}</span>}
              </Link>
            </li>
          );
        })}
      </ol>
      {pages.map((t) => {
        const deck = t.blocks.some((b) => b.type === "slides");
        const p = cheatProgress(state(t.id).answers ?? {});
        return (
          <Link key={t.id} href={`/sprints/${sprintId}/tickets/${t.id}`} className="lean-item cheat-link">
            <span className="n" aria-hidden>{deck ? "🖼️" : "📋"}</span>
            <span className="t"><strong>{t.title}</strong><span className="small muted">{t.briefing}</span></span>
            {!deck && <span className="small">{p.locked}/{p.total} 條{p.review ? ` · 要複習 ${p.review}` : ""}</span>}
          </Link>
        );
      })}
      {children}
    </div>
  );
}

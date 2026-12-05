"use client";

import { useState } from "react";
import { Markdown } from "@/components/Markdown";

type Line = { text: string; part: string; explain: string };

const REQUEST: Line[] = [
  { text: "POST /api/shifts/3/signups HTTP/1.1", part: "Request line", explain: "**Method** (`POST`: create something), **path** (`/api/shifts/3/signups`: which resource) and the **HTTP version**. This one line says what the client wants." },
  { text: "Host: volunteer.example.org", part: "Header", explain: "`Host` says which site is meant. One server computer can host many sites, so this is required." },
  { text: "Content-Type: application/json", part: "Header", explain: "The body is JSON, so the server knows how to read it." },
  { text: "Accept: application/json", part: "Header", explain: "The client would like the answer as JSON too." },
  { text: "Cookie: session=s1x42", part: "Header", explain: "Who is asking: the browser attaches the session cookie automatically (Part V)." },
  { text: "", part: "Blank line", explain: "An empty line ends the headers. Everything after it is the body." },
  { text: '{"volunteer": "Amy"}', part: "Body", explain: "The data itself, as JSON. GET requests usually have no body." },
];

const RESPONSE: Line[] = [
  { text: "HTTP/1.1 201 Created", part: "Status line", explain: "The version, then the **status code** `201` and a short text for humans, `Created`. The code is the server's one-number summary of how it went; the section below explains them." },
  { text: "Content-Type: application/json", part: "Header", explain: "The body that follows is JSON." },
  { text: "Location: /api/signups/7", part: "Header", explain: "Where the new sign-up now lives. The client can GET this path later." },
  { text: "Content-Length: 43", part: "Header", explain: "The body is 43 bytes long, so the client knows when it has read all of it." },
  { text: "", part: "Blank line", explain: "End of the headers." },
  { text: '{"id": 7, "shiftId": 3, "volunteer": "Amy"}', part: "Body", explain: "The new sign-up, as JSON, including the id the server gave it." },
];

function Message({ title, lines, sel, onSel }: { title: string; lines: Line[]; sel: number | null; onSel: (i: number) => void }) {
  return (
    <div>
      <div className="wm-label">{title}</div>
      <div className="wm-anatomy" role="list">
        {lines.map((l, i) => (
          <button key={i} role="listitem" className={`wm-anatomy-line${sel === i ? " on" : ""}${l.part === "Blank line" ? " blank" : ""}`} onClick={() => onSel(i)}>
            <span className="wm-anatomy-tag">{l.part}</span>
            <code>{l.text || "(empty line)"}</code>
          </button>
        ))}
      </div>
    </div>
  );
}

/** A request and its response; click any line to see what it is for. */
export function HttpAnatomy({ only }: { only?: "request" | "response" }) {
  const [sel, setSel] = useState<{ side: "req" | "res"; i: number }>({ side: only === "response" ? "res" : "req", i: 0 });
  const line = (sel.side === "req" ? REQUEST : RESPONSE)[sel.i];
  return (
    <div className="wm-widget">
      <h4>🔍 {only === "request" ? "A request, line by line" : only === "response" ? "A response, line by line" : "Anatomy of one request and its response"}</h4>
      <p className="small muted" style={{ marginTop: 0 }}>Click any line to see what it does.</p>
      <div className={only ? "" : "wm-grid2"}>
        {only !== "response" && <Message title="Request (browser → server)" lines={REQUEST} sel={sel.side === "req" ? sel.i : null} onSel={(i) => setSel({ side: "req", i })} />}
        {only !== "request" && <Message title="Response (server → browser)" lines={RESPONSE} sel={sel.side === "res" ? sel.i : null} onSel={(i) => setSel({ side: "res", i })} />}
      </div>
      <div className="callout lead" aria-live="polite">
        <strong>{line.part}</strong>
        <Markdown>{line.explain}</Markdown>
      </div>
    </div>
  );
}

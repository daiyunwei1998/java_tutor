"use client";

import { useEffect, useState } from "react";
import { Markdown } from "@/components/Markdown";

/**
 * Real requests for the DevTools chapter. Each button sends one request to the site's own lab API
 * (api/_core/lab.py). The page deliberately does not show the answer: students find it in the
 * browser's real DevTools → Network tab, then answer the questions here.
 */

type Captured = { status: number; code: string; location: string; id?: number };
type Ask =
  | { kind: "choice"; q: string; options: string[]; answer: number; explain: string }
  /** Typed answer, checked against something only visible in DevTools. */
  | { kind: "text"; q: string; expected: (c: Captured) => string; explain: string; placeholder?: string };

type Step = {
  id: string;
  title: string;
  intro: string;
  button: string;
  send: (prev: Record<string, Captured>) => { method: string; url: string; body?: string } | null;
  needs?: string;
  asks: Ask[];
};

const STEPS: Step[] = [
  {
    id: "list",
    title: "Load the shift list",
    intro: "The simplest request: ask the server for data. In DevTools, the new row is called **shifts**. Click it, then look at the **Headers** tab and the **Preview** tab.",
    button: "Send: load the shift list",
    send: () => ({ method: "GET", url: "/api/lab/shifts" }),
    asks: [
      { kind: "choice", q: "Which **method** did the request use? (Headers → General → Request Method)", options: ["GET", "POST", "DELETE"], answer: 0, explain: "Reading data is a GET." },
      { kind: "choice", q: "Which **status code** came back?", options: ["200", "201", "404"], answer: 0, explain: "200 OK: the request worked and the body has the answer." },
      { kind: "choice", q: "In **Response Headers**, what is the `content-type`?", options: ["text/html", "application/json", "image/png"], answer: 1, explain: "The server says the body is JSON." },
      { kind: "choice", q: "Open the **Preview** tab. How many shifts are in the list?", options: ["2", "3", "5"], answer: 1, explain: "Preview shows the JSON as a tree you can open: three objects, indexes 0, 1, 2." },
      { kind: "text", q: "In **Response Headers**, find `x-lab-code` and type its value. (It changes on every request, so it can only be found in DevTools.)", expected: (c) => c.code, explain: "Custom headers like this are just more `name: value` lines in the response.", placeholder: "e.g. otter-42" },
    ],
  },
  {
    id: "signup",
    title: "Sign Amy up for a shift",
    intro: "Now a request that **sends** data. Click the new **signups** row. This time, also open the **Payload** tab: that is the request's body.",
    button: "Send: sign Amy up for shift 3",
    send: () => ({ method: "POST", url: "/api/lab/shifts/3/signups", body: JSON.stringify({ volunteer: "Amy" }) }),
    asks: [
      { kind: "choice", q: "Which method, and which status?", options: ["GET · 200", "POST · 201", "POST · 200"], answer: 1, explain: "POST creates something; 201 Created says it worked and something new exists." },
      { kind: "choice", q: "What does the **Payload** tab show?", options: ['{"volunteer": "Amy"}', '{"shiftId": 3}', "Nothing"], answer: 0, explain: "The body carries the data. The shift number is already in the path." },
      { kind: "text", q: "In **Response Headers**, what is the `location`? (where the new sign-up lives)", expected: (c) => c.location, explain: "201 Created comes with a Location header pointing at the new thing.", placeholder: "/api/lab/signups/…" },
      { kind: "choice", q: "Why did the first request (load the list) have **no** Payload tab?", options: ["It failed", "GET only asks; it sends no body", "DevTools hides it"], answer: 1, explain: "A GET's question is all in its path; there is no body." },
    ],
  },
  {
    id: "missing",
    title: "Ask for a shift that does not exist",
    intro: "Not every request works. Watch the colour of the new row in the Network list.",
    button: "Send: open shift 99",
    send: () => ({ method: "GET", url: "/api/lab/shifts/99" }),
    asks: [
      { kind: "choice", q: "Which status came back?", options: ["200", "404", "500"], answer: 1, explain: "404 Not Found: the request was fine, but there is no shift 99. DevTools shows failed requests in red." },
      { kind: "choice", q: "Open the **Response** tab. What does the server say?", options: ['"No shift 99"', '"Server crashed"', "It is empty"], answer: 0, explain: "A good API explains errors in the body, so the page can show a useful message." },
      { kind: "choice", q: "The status starts with **4**. Whose mistake does that suggest?", options: ["The server's", "The request's (the client asked for something wrong)", "The internet's"], answer: 1, explain: "4xx = fix what you sent. 5xx = the server failed." },
    ],
  },
  {
    id: "bad",
    title: "Send a sign-up with no name",
    intro: "The form was submitted with the name left empty.",
    button: 'Send: sign up with volunteer ""',
    send: () => ({ method: "POST", url: "/api/lab/shifts/3/signups", body: JSON.stringify({ volunteer: "" }) }),
    asks: [
      { kind: "choice", q: "Which status came back?", options: ["201", "400", "404"], answer: 1, explain: "400 Bad Request: the server understood the request but the data is not acceptable." },
      { kind: "choice", q: "What does the Response say is wrong?", options: ["volunteer must not be empty", "No shift 3", "Unauthorized"], answer: 0, explain: "Always read the error body; it usually tells you exactly what to fix." },
    ],
  },
  {
    id: "cancel",
    title: "Cancel Amy's sign-up",
    intro: "This uses the address from step 2's Location header.",
    button: "Send: cancel the sign-up",
    needs: "signup",
    send: (prev) => (prev.signup?.id ? { method: "DELETE", url: `/api/lab/signups/${prev.signup.id}` } : null),
    asks: [
      { kind: "choice", q: "Which method and status?", options: ["POST · 200", "DELETE · 204", "DELETE · 404"], answer: 1, explain: "DELETE removes something; 204 No Content means \"done, nothing to send back\"." },
      { kind: "choice", q: "What do you see in the **Response** tab?", options: ["The deleted sign-up as JSON", "Nothing: 204 has no body", "An error"], answer: 1, explain: "204 responses have no body on purpose." },
    ],
  },
  {
    id: "moved",
    title: "Follow an old link",
    intro: "An old address that has moved somewhere else. Count the new rows in the Network list carefully.",
    button: "Send: open the old address /api/lab/old-shifts",
    send: () => ({ method: "GET", url: "/api/lab/old-shifts" }),
    asks: [
      { kind: "choice", q: "How many new rows appeared for this one button press?", options: ["1", "2", "3"], answer: 1, explain: "old-shifts answered 301, and the browser automatically sent a second request to the new address." },
      { kind: "choice", q: "What status did **old-shifts** get?", options: ["200", "301", "404"], answer: 1, explain: "301 Moved Permanently: \"this address has moved; use the new one from now on\"." },
      { kind: "text", q: "In that 301 response's headers, what is the `location`?", expected: () => "/api/lab/shifts", explain: "The Location header says where it moved to. Your JavaScript never even sees the 301: the browser follows it by itself.", placeholder: "/api/lab/…" },
    ],
  },
];

const KEY = "jt.webmap.networklab";
const norm = (s: string) => s.trim().toLowerCase().replace(/^https?:\/\/[^/]+/, "").replace(/^["']|["']$/g, "");

function ChoiceAsk({ a, pick, onPick }: { a: Extract<Ask, { kind: "choice" }>; pick?: number; onPick: (k: number) => void }) {
  const done = pick !== undefined;
  return (
    <>
      <div className="predict" style={{ border: 0, padding: 0, margin: "6px 0 0", background: "none" }}>
        {a.options.map((o, k) => {
          const cls = done ? (k === a.answer ? "correct" : k === pick ? "wrong" : "") : "";
          return (
            <button key={k} className={`btn opt ${cls}`} onClick={() => onPick(k)} aria-pressed={pick === k}>
              {done && k === a.answer ? "✓ " : done && k === pick ? "✗ " : ""}
              {o}
            </button>
          );
        })}
      </div>
      {done && (
        <div className={`callout ${pick === a.answer ? "" : "warn"}`}>
          <strong>{pick === a.answer ? "Correct." : "Not quite."}</strong> <Markdown>{a.explain}</Markdown>
        </div>
      )}
    </>
  );
}

function TextAsk({ a, captured, value, onAnswer }: { a: Extract<Ask, { kind: "text" }>; captured?: Captured; value?: string; onAnswer: (v: string) => void }) {
  const [draft, setDraft] = useState(value ?? "");
  const expected = captured ? a.expected(captured) : "";
  const checked = value !== undefined;
  const ok = checked && !!expected && norm(value!) === norm(expected);
  return (
    <>
      <div className="wm-row" style={{ marginTop: 6 }}>
        <input className="wm-input" style={{ padding: "6px 8px", minWidth: 220 }} value={draft} placeholder={a.placeholder} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && onAnswer(draft)} aria-label="Your answer" />
        <button className="btn small" disabled={!captured || !draft.trim()} onClick={() => onAnswer(draft)}>Check</button>
      </div>
      {checked && (
        <div className={`callout ${ok ? "" : "warn"}`}>
          {ok ? <><strong>Correct.</strong> <Markdown>{a.explain}</Markdown></> : <>Not quite. Make sure you clicked the newest row for this step (send it again if you are unsure, but the code changes each time), and copy the value exactly.</>}
        </div>
      )}
    </>
  );
}

export function NetworkLab() {
  const [captured, setCaptured] = useState<Record<string, Captured>>({});
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    try {
      setAnswers(JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {});
    } catch {
      /* storage blocked: answers just aren't remembered */
    }
  }, []);
  function answer(key: string, v: number | string) {
    const next = { ...answers, [key]: v };
    setAnswers(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  async function send(step: Step) {
    const req = step.send(captured);
    if (!req) return;
    setBusy(step.id);
    setErr(null);
    try {
      const r = await fetch(req.url, {
        method: req.method,
        headers: req.body ? { "Content-Type": "application/json" } : undefined,
        body: req.body,
        cache: "no-store",
      });
      let id: number | undefined;
      if (r.headers.get("content-type")?.includes("json")) {
        const j = await r.json().catch(() => null);
        if (j && typeof j.id === "number") id = j.id;
      }
      // Clear typed answers for this step: the code and the new id change with every request.
      const cleared = Object.fromEntries(Object.entries(answers).filter(([k]) => !(k.startsWith(`${step.id}.`) && typeof answers[k] === "string")));
      setAnswers(cleared);
      setCaptured((c) => ({ ...c, [step.id]: { status: r.status, code: r.headers.get("x-lab-code") ?? "", location: r.headers.get("location") ?? "", id } }));
    } catch {
      setErr("The request could not be sent. Check your internet connection (the lab needs this website's server).");
    } finally {
      setBusy(null);
    }
  }

  const total = STEPS.reduce((n, s) => n + s.asks.length, 0);
  const correct = STEPS.reduce(
    (n, s) =>
      n +
      s.asks.filter((a, i) => {
        const v = answers[`${s.id}.${i}`];
        if (a.kind === "choice") return v === a.answer;
        const c = captured[s.id];
        return typeof v === "string" && !!c && norm(v) === norm(a.expected(c));
      }).length,
    0,
  );

  return (
    <div className="wm-widget">
      <div className="wm-row" style={{ justifyContent: "space-between" }}>
        <h4>🔬 Network lab: real requests, found in real DevTools</h4>
        <span className="small muted">{correct}/{total} correct</span>
      </div>
      <p className="small muted" style={{ marginTop: 0 }}>Keep DevTools open on the <strong>Network</strong> tab with the <strong>Fetch/XHR</strong> filter on. Each button sends one real request to this website&apos;s server. The answers are not shown here: find them in DevTools.</p>
      {err && <div className="callout warn">{err}</div>}
      {STEPS.map((s, n) => {
        const c = captured[s.id];
        const blocked = s.needs && !captured[s.needs]?.id;
        return (
          <section key={s.id} className="wm-lab-step">
            <h5>Step {n + 1} · {s.title}</h5>
            <Markdown>{s.intro}</Markdown>
            <div className="wm-row">
              <button className="btn primary" disabled={busy !== null || !!blocked} onClick={() => send(s)}>
                {busy === s.id ? "Sending…" : `▶ ${s.button}`}
              </button>
              {blocked && <span className="small muted">Do step 2 first: this needs the new sign-up&apos;s address.</span>}
              {c && <span className="small">✓ Sent. Now find it in the Network tab.</span>}
            </div>
            {s.asks.map((a, i) => {
              const key = `${s.id}.${i}`;
              return (
                <div key={key} className="wm-quiz-q">
                  <div style={{ fontWeight: 600 }}><Markdown>{`${String.fromCharCode(97 + i)}) ${a.q}`}</Markdown></div>
                  {!c && <p className="small muted" style={{ margin: "2px 0" }}>Press the button above first.</p>}
                  {c && a.kind === "choice" && <ChoiceAsk a={a} pick={answers[key] as number | undefined} onPick={(k) => answer(key, k)} />}
                  {c && a.kind === "text" && <TextAsk key={`${key}-${c.code}`} a={a} captured={c} value={answers[key] as string | undefined} onAnswer={(v) => answer(key, v)} />}
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}

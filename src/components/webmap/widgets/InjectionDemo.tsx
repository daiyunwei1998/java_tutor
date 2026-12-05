"use client";

import { useEffect, useRef, useState } from "react";
import { COORDINATORS_SCHEMA, loadSqlJs, queryFirst, VOLUNTEER_SCHEMA, type QueryResult, type SqlDatabase } from "@/lib/webmap/sqlite";
import { ResultTable } from "./SqlPlayground";

const PRESETS: { label: string; input: string }[] = [
  { label: "Normal: Amy", input: "amy@example.org" },
  { label: "Attack: show everyone", input: "' OR '1'='1" },
  { label: "Attack: read another table", input: "x' UNION SELECT username, password_hash, 'stolen' FROM coordinators --" },
  { label: "A real email with a quote", input: "o'brien@example.org" },
];

const BASE = "SELECT name, email, phone FROM volunteers WHERE email = ";

/** Type an email into a "look up my details" feature, built two ways: string concatenation vs PreparedStatement. */
export function InjectionDemo() {
  const db = useRef<SqlDatabase | null>(null);
  const [ready, setReady] = useState(false);
  const [safe, setSafe] = useState(false);
  const [input, setInput] = useState(PRESETS[0].input);
  const [out, setOut] = useState<{ sql: string; result?: QueryResult; error?: string; safe: boolean } | null>(null);

  useEffect(() => {
    let alive = true;
    loadSqlJs().then((S) => {
      if (!alive) return;
      const d = new S.Database();
      d.run(VOLUNTEER_SCHEMA + COORDINATORS_SCHEMA);
      db.current = d;
      setReady(true);
    });
    return () => {
      alive = false;
      db.current?.close();
    };
  }, []);

  function lookUp(value = input, isSafe = safe) {
    if (!db.current) return;
    const sql = isSafe ? `${BASE}?` : `${BASE}'${value}'`;
    try {
      const result = isSafe ? queryFirst(db.current, sql, [value]) : queryFirst(db.current, sql);
      setOut({ sql, result, safe: isSafe });
    } catch (e) {
      setOut({ sql, error: e instanceof Error ? e.message : String(e), safe: isSafe });
    }
  }

  const javaUnsafe = `String sql = "${BASE}'" + input + "'";\nResultSet rs = statement.executeQuery(sql);`;
  const javaSafe = `PreparedStatement ps = conn.prepareStatement(\n    "${BASE}?");\nps.setString(1, input);\nResultSet rs = ps.executeQuery();`;
  const leaked = out?.result && out.result.values.length > 1;

  return (
    <div className="wm-widget">
      <h4>💉 "Look up my contact details": two ways to build the query</h4>
      <div className="wm-row" role="radiogroup" aria-label="How the Java code builds the query">
        <button role="radio" aria-checked={!safe} className={`btn small${!safe ? " primary" : ""}`} onClick={() => { setSafe(false); setOut(null); }}>❌ String concatenation</button>
        <button role="radio" aria-checked={safe} className={`btn small${safe ? " primary" : ""}`} onClick={() => { setSafe(true); setOut(null); }}>✅ PreparedStatement</button>
      </div>
      <div className="wm-label">The Java code</div>
      <pre className="wm-msg">{safe ? javaSafe : javaUnsafe}</pre>

      <div className="wm-label">Try an input</div>
      <div className="wm-row">
        {PRESETS.map((p) => (
          <button key={p.label} className="btn small" disabled={!ready} onClick={() => { setInput(p.input); lookUp(p.input); }}>{p.label}</button>
        ))}
      </div>
      <div className="wm-row" style={{ marginTop: 6 }}>
        <input className="wm-input" style={{ flex: 1, minWidth: 240, padding: "6px 8px" }} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && lookUp()} aria-label="Email to look up" />
        <button className="btn primary" disabled={!ready} onClick={() => lookUp()}>Look up</button>
      </div>

      {out && (
        <>
          <div className="wm-label">{out.safe ? "What the database receives: the SQL, and the value separately" : "What the database receives: one string"}</div>
          <pre className="wm-msg">
            {out.sql}
            {out.safe && `\n\nparameter 1 = ${JSON.stringify(input)}`}
          </pre>
          <div className="wm-label">What the page shows</div>
          {out.result && <ResultTable result={out.result} />}
          {out.error && <pre className="wm-msg wm-err">SQL error: {out.error}{"\n"}(A real app would answer 500, and the error message itself tells an attacker the input reached the SQL.)</pre>}
          {!out.safe && leaked && <div className="callout warn">🚨 A stranger now sees data that is not theirs. The input changed what the query <em>means</em>.</div>}
          {out.safe && <div className="callout">The whole input was compared with <code>email</code> as one value. It cannot change the query.</div>}
        </>
      )}
    </div>
  );
}

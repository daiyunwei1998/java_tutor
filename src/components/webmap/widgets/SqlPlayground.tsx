"use client";

import { useEffect, useRef, useState } from "react";
import { Markdown } from "@/components/Markdown";
import { SQL_SETS } from "@/content/webbook/sqlExercises";
import { checkExercise, runSql, type RunOutcome } from "@/lib/webmap/sqlCheck";
import { loadSqlJs, VOLUNTEER_SCHEMA, type QueryResult, type SqlDatabase } from "@/lib/webmap/sqlite";

const TABLES: { name: string; cols: string }[] = [
  { name: "volunteers", cols: "id, name, email, phone" },
  { name: "shifts", cols: "id, title, shift_date, location, slots" },
  { name: "signups", cols: "id, shift_id → shifts, volunteer_id → volunteers, hours" },
];

const DONE = (set: string) => `jt.webmap.sql.${set}`;

export function ResultTable({ result }: { result: QueryResult }) {
  if (!result.values.length) return <p className="small muted">(no rows)</p>;
  return (
    <div style={{ overflowX: "auto", maxHeight: 320 }}>
      <table className="wm-table">
        <thead><tr>{result.columns.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
        <tbody>
          {result.values.map((r, i) => (
            <tr key={i}>{r.map((v, j) => <td key={j}>{v === null ? <span className="muted">NULL</span> : String(v)}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <div className="small muted">{result.values.length} row{result.values.length === 1 ? "" : "s"}</div>
    </div>
  );
}

/** A real SQLite database in the page with the volunteer tables, a query box, and checkable exercises. */
export function SqlPlayground({ set }: { set: string }) {
  const conf = SQL_SETS[set] ?? SQL_SETS.select;
  const sqlRef = useRef<{ Database: new () => SqlDatabase } | null>(null);
  const dbRef = useRef<SqlDatabase | null>(null);
  const [ready, setReady] = useState<"loading" | "ok" | "error">("loading");
  const [sql, setSql] = useState(conf.starter);
  const [out, setOut] = useState<RunOutcome | null>(null);
  const [active, setActive] = useState(0);
  const [verdict, setVerdict] = useState<{ ok: boolean; message: string } | null>(null);
  const [shown, setShown] = useState<Record<string, "hint" | "solution">>({});
  const [done, setDone] = useState<Record<string, boolean>>({});

  const fresh = () => {
    const d = new sqlRef.current!.Database();
    d.run(VOLUNTEER_SCHEMA);
    return d;
  };

  useEffect(() => {
    let alive = true;
    loadSqlJs().then(
      (S) => {
        if (!alive) return;
        sqlRef.current = S;
        dbRef.current = fresh();
        setReady("ok");
      },
      () => alive && setReady("error"),
    );
    try {
      setDone(JSON.parse(localStorage.getItem(DONE(set)) ?? "{}") ?? {});
    } catch {
      /* storage blocked: progress just isn't remembered */
    }
    return () => {
      alive = false;
      dbRef.current?.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [set]);

  function run(text = sql) {
    if (!dbRef.current) return;
    setOut(runSql(dbRef.current, text));
  }

  function check() {
    if (!sqlRef.current) return;
    const ex = conf.exercises[active];
    const v = checkExercise(fresh, ex, sql);
    setVerdict(v);
    run();
    if (v.ok) {
      const next = { ...done, [ex.id]: true };
      setDone(next);
      try {
        localStorage.setItem(DONE(set), JSON.stringify(next));
      } catch {
        /* ignore */
      }
    }
  }

  function reset() {
    dbRef.current?.close();
    dbRef.current = fresh();
    setOut(null);
    setVerdict(null);
  }

  const ex = conf.exercises[active];
  const solved = conf.exercises.filter((e) => done[e.id]).length;

  return (
    <div className="wm-widget">
      <div className="wm-row" style={{ justifyContent: "space-between" }}>
        <h4>🛢️ SQL playground · {conf.title}</h4>
        <span className="small muted">{solved}/{conf.exercises.length} exercises solved</span>
      </div>
      {ready === "loading" && <p className="small muted">Starting the database…</p>}
      {ready === "error" && <p className="callout warn">The SQL engine could not be loaded. Check your connection and reload the page.</p>}

      <div className="wm-label">Tables (click to see the data)</div>
      <div className="wm-row">
        {TABLES.map((t) => (
          <button key={t.name} className="btn small" disabled={ready !== "ok"} title={t.cols} onClick={() => { const q = `SELECT * FROM ${t.name};`; setSql(q); run(q); }}>
            {t.name} <span className="muted">({t.cols})</span>
          </button>
        ))}
      </div>

      <div className="wm-label">Exercises</div>
      <div className="wm-row" role="tablist">
        {conf.exercises.map((e, i) => (
          <button key={e.id} role="tab" aria-selected={i === active} className={`btn small${i === active ? " primary" : ""}`} onClick={() => { setActive(i); setVerdict(null); }}>
            {done[e.id] ? "✓ " : ""}{i + 1}
          </button>
        ))}
      </div>
      <div className="wm-sql-task">
        <Markdown>{`**${active + 1}.** ${ex.prompt}`}</Markdown>
        <div className="wm-row">
          <button className="btn small ghost" onClick={() => setShown({ ...shown, [ex.id]: "hint" })}>Hint</button>
          <button className="btn small ghost" onClick={() => setShown({ ...shown, [ex.id]: "solution" })}>Show a solution</button>
        </div>
        {shown[ex.id] === "hint" && <div className="callout"><Markdown>{ex.hint}</Markdown></div>}
        {shown[ex.id] === "solution" && <pre className="wm-msg">{ex.solution}</pre>}
      </div>

      <textarea
        className="wm-sql-input"
        value={sql}
        spellCheck={false}
        rows={Math.max(4, sql.split("\n").length + 1)}
        onChange={(e) => setSql(e.target.value)}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
            e.preventDefault();
            run();
          }
        }}
        aria-label="SQL query"
      />
      <div className="wm-row">
        <button className="btn primary" disabled={ready !== "ok"} onClick={() => run()}>▶ Run <span className="small">(Ctrl+Enter)</span></button>
        <button className="btn" disabled={ready !== "ok"} onClick={check}>✓ Check exercise {active + 1}</button>
        <button className="btn ghost small" disabled={ready !== "ok"} onClick={reset}>Reset data</button>
      </div>
      {verdict && <div className={`callout ${verdict.ok ? "" : "warn"}`}><strong>{verdict.ok ? "✓ " : "✗ "}</strong>{verdict.message}</div>}
      {out && (
        <div style={{ marginTop: 8 }}>
          <div className="wm-label">Result</div>
          {out.kind === "rows" && <ResultTable result={out.result} />}
          {out.kind === "changed" && <p className="small">Done: {out.rows} row{out.rows === 1 ? "" : "s"} changed. Click a table above to see it.</p>}
          {out.kind === "error" && <pre className="wm-msg wm-err">{out.message}</pre>}
        </div>
      )}
    </div>
  );
}

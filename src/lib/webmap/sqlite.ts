/**
 * A real SQLite database in the browser (sql.js, MIT, files in public/sqljs/), for the Web Map SQL chapters.
 * Loaded on demand with a script tag so the 700 kB engine is only fetched on pages that use it.
 */

export type SqlValue = number | string | Uint8Array | null;
export type QueryResult = { columns: string[]; values: SqlValue[][] };

export interface SqlStatement {
  bind(values: SqlValue[]): boolean;
  step(): boolean;
  get(): SqlValue[];
  getColumnNames(): string[];
  free(): boolean;
}
export interface SqlDatabase {
  exec(sql: string): QueryResult[];
  run(sql: string): void;
  prepare(sql: string): SqlStatement;
  getRowsModified(): number;
  close(): void;
}
type SqlJs = { Database: new () => SqlDatabase };

declare global {
  interface Window {
    initSqlJs?: (config: { locateFile: (f: string) => string }) => Promise<SqlJs>;
  }
}

let loading: Promise<SqlJs> | null = null;

export function loadSqlJs(): Promise<SqlJs> {
  if (loading) return loading;
  loading = new Promise<SqlJs>((resolve, reject) => {
    const start = () => window.initSqlJs!({ locateFile: (f) => `/sqljs/${f}` }).then(resolve, reject);
    if (window.initSqlJs) return void start();
    const s = document.createElement("script");
    s.src = "/sqljs/sql-wasm.js";
    s.async = true;
    s.onload = start;
    s.onerror = () => reject(new Error("Could not load the SQL engine."));
    document.head.appendChild(s);
  }).catch((e) => {
    loading = null; // allow a retry
    throw e;
  });
  return loading;
}

/** The volunteer app's tables, used by every SQL widget. */
export const VOLUNTEER_SCHEMA = `
CREATE TABLE volunteers (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT
);
CREATE TABLE shifts (
  id         INTEGER PRIMARY KEY,
  title      TEXT NOT NULL,
  shift_date DATE NOT NULL,
  location   TEXT,
  slots      INTEGER NOT NULL
);
CREATE TABLE signups (
  id           INTEGER PRIMARY KEY,
  shift_id     INTEGER NOT NULL REFERENCES shifts(id),
  volunteer_id INTEGER NOT NULL REFERENCES volunteers(id),
  hours        INTEGER
);
INSERT INTO volunteers (id, name, email, phone) VALUES
  (1, 'Amy',  'amy@example.org',  '0912-000-111'),
  (2, 'Ben',  'ben@example.org',  '0912-000-222'),
  (3, 'Chen', 'chen@example.org', '0912-000-333'),
  (4, 'Dana', 'dana@example.org', NULL),
  (5, 'Eli',  'eli@example.org',  '0912-000-555'),
  (6, 'Alex', 'alex@example.org', '0912-000-666');
INSERT INTO shifts (id, title, shift_date, location, slots) VALUES
  (1, 'Food bank: sorting', '2026-12-05', 'Community Hall', 4),
  (2, 'Park clean-up',      '2026-12-06', 'Riverside Park', 6),
  (3, 'Reading buddies',    '2026-12-07', 'City Library',   2),
  (4, 'Soup kitchen',       '2026-12-12', 'Community Hall', 3),
  (5, 'Tree planting',      '2027-01-09', 'Hill Trail',     10);
INSERT INTO signups (id, shift_id, volunteer_id, hours) VALUES
  (1, 1, 1, 3), (2, 1, 2, 3), (3, 3, 1, 2), (4, 3, 3, 2),
  (5, 4, 2, 4), (6, 4, 4, 4), (7, 4, 5, 4), (8, 2, 6, 2);
`;

/** Extra table for the SQL injection demo: what an attacker should never see. */
export const COORDINATORS_SCHEMA = `
CREATE TABLE coordinators (
  id            INTEGER PRIMARY KEY,
  username      TEXT NOT NULL,
  password_hash TEXT NOT NULL
);
INSERT INTO coordinators VALUES
  (1, 'mrs.lin',  '$2a$10$N9qo8uLOickgx2ZMRZoMye'),
  (2, 'coach.wu', '$2a$10$7EqJtq98hPqEX7fNZaFWoO');
`;

export async function freshDb(extra = ""): Promise<SqlDatabase> {
  const SQL = await loadSqlJs();
  const db = new SQL.Database();
  db.run(VOLUNTEER_SCHEMA + extra);
  return db;
}

/** Run only the first statement of `sql`, optionally with bound parameters (like JDBC executeQuery). */
export function queryFirst(db: SqlDatabase, sql: string, params?: SqlValue[]): QueryResult {
  const st = db.prepare(sql);
  try {
    if (params) st.bind(params);
    const values: SqlValue[][] = [];
    while (st.step()) values.push(st.get());
    return { columns: st.getColumnNames(), values };
  } finally {
    st.free();
  }
}

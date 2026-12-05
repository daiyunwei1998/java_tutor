import type { SqlExercise } from "@/content/webbook/sqlExercises";
import type { QueryResult, SqlDatabase } from "./sqlite";

export type RunOutcome =
  | { kind: "rows"; result: QueryResult }
  | { kind: "changed"; rows: number }
  | { kind: "error"; message: string };

/** Run everything the student typed; show the last result table, or how many rows changed. */
export function runSql(db: SqlDatabase, sql: string): RunOutcome {
  if (!sql.trim()) return { kind: "error", message: "Type a query first." };
  try {
    const results = db.exec(sql);
    if (results.length) return { kind: "rows", result: results[results.length - 1] };
    return { kind: "changed", rows: db.getRowsModified() };
  } catch (e) {
    return { kind: "error", message: e instanceof Error ? e.message : String(e) };
  }
}

const rowKey = (r: unknown[]) => JSON.stringify(r);

function sameRows(a: QueryResult | undefined, b: QueryResult | undefined, ordered: boolean): string | null {
  const av = a?.values ?? [], bv = b?.values ?? [];
  const ac = a?.columns.length ?? 0, bc = b?.columns.length ?? 0;
  if (ac !== bc) return `Your result has ${ac} column${ac === 1 ? "" : "s"}; the expected one has ${bc}.`;
  if (av.length !== bv.length) return `Your result has ${av.length} row${av.length === 1 ? "" : "s"}; the expected one has ${bv.length}.`;
  const ak = av.map(rowKey), bk = bv.map(rowKey);
  if (ordered) {
    if (ak.every((k, i) => k === bk[i])) return null;
    const sorted = (x: string[]) => [...x].sort().join("\n");
    return sorted(ak) === sorted(bk) ? "The right rows, but not in the right order." : "Some rows or values differ from the expected result.";
  }
  return [...ak].sort().join("\n") === [...bk].sort().join("\n") ? null : "Some rows or values differ from the expected result.";
}

/** Check an exercise by running the student's SQL and the solution on two fresh databases. */
export function checkExercise(fresh: () => SqlDatabase, ex: SqlExercise, sql: string): { ok: boolean; message: string } {
  const mine = fresh(), theirs = fresh();
  try {
    let got: QueryResult | undefined;
    try {
      const r = mine.exec(sql);
      got = r[r.length - 1];
    } catch (e) {
      return { ok: false, message: `SQL error: ${e instanceof Error ? e.message : String(e)}` };
    }
    const r2 = theirs.exec(ex.solution);
    if (ex.check) {
      const diff = sameRows(mine.exec(ex.check)[0], theirs.exec(ex.check)[0], true);
      return diff ? { ok: false, message: `The table does not look right afterwards. ${diff}` } : { ok: true, message: "Correct: the table now looks exactly as expected." };
    }
    if (!got) return { ok: false, message: "Your SQL did not return any rows to compare. Use SELECT." };
    const diff = sameRows(got, r2[r2.length - 1], !!ex.ordered);
    return diff ? { ok: false, message: diff } : { ok: true, message: "Correct!" };
  } finally {
    mine.close();
    theirs.close();
  }
}

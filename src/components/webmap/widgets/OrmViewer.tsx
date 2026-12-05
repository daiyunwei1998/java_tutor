"use client";

import { useState } from "react";
import { Markdown } from "@/components/Markdown";

type Call = { label: string; java: string; sql: string; note: string };

const COLS = "s1_0.id,s1_0.location,s1_0.shift_date,s1_0.slots,s1_0.title";

const CALLS: Call[] = [
  {
    label: "findAll()",
    java: "List<Shift> all = shiftRepository.findAll();",
    sql: `select ${COLS}\nfrom shifts s1_0`,
    note: "Inherited from `JpaRepository`. Every column of every row; each row becomes a `Shift` object. (`s1_0` is a table alias Hibernate makes up.)",
  },
  {
    label: "findById(3L)",
    java: "Optional<Shift> s = shiftRepository.findById(3L);",
    sql: `select ${COLS}\nfrom shifts s1_0\nwhere s1_0.id=?\n\n-- parameter 1: 3`,
    note: "Returns an `Optional`, because the row may not exist. The `?` is a parameter, exactly like a PreparedStatement: the ORM protects you from SQL injection here.",
  },
  {
    label: "save(new shift)",
    java: 'Shift s = new Shift("Beach clean-up", LocalDate.of(2026, 12, 20), 5);\nshiftRepository.save(s);\n// s.getId() now holds the new id',
    sql: "insert into shifts (location,shift_date,slots,title)\nvalues (?,?,?,?)\n\n-- parameters: null, 2026-12-20, 5, 'Beach clean-up'",
    note: "The id is null, so this is a new row: **INSERT**. The database generates the id (`IDENTITY`) and Hibernate copies it into the object.",
  },
  {
    label: "change + save",
    java: "Shift s = shiftRepository.findById(2L).orElseThrow();\ns.setSlots(8);\nshiftRepository.save(s);",
    sql: `select ${COLS}\nfrom shifts s1_0\nwhere s1_0.id=?\n\nupdate shifts\nset location=?,shift_date=?,slots=?,title=?\nwhere id=?`,
    note: "The object already has an id, so `save` means **UPDATE**. You changed one field in Java; by default Hibernate writes every column.",
  },
  {
    label: "deleteById(3L)",
    java: "shiftRepository.deleteById(3L);",
    sql: `select ${COLS}\nfrom shifts s1_0\nwhere s1_0.id=?\n\ndelete from shifts\nwhere id=?`,
    note: "Spring Data first loads the object, then deletes it. If shift 3 still has sign-ups, the database refuses (foreign key), which is something to handle in your service.",
  },
  {
    label: "findByShiftId(3L)",
    java: "List<Signup> list = signupRepository.findByShiftId(3L);",
    sql: "select s1_0.id,s1_0.hours,s1_0.shift_id,s1_0.volunteer_id\nfrom signups s1_0\nwhere s1_0.shift_id=?",
    note: "A **derived query**: Spring reads the method name `findBy` + `Shift` + `Id` and builds the WHERE clause. `ShiftId` means the `id` of the `shift` field, which is stored in the `shift_id` column.",
  },
  {
    label: "countByShiftId(3L)",
    java: "long n = signupRepository.countByShiftId(3L);",
    sql: "select count(s1_0.id)\nfrom signups s1_0\nwhere s1_0.shift_id=?",
    note: "`countBy…` returns a number instead of objects. This is the \"free slots\" calculation from the SQL chapter, done by name.",
  },
  {
    label: "existsBy…And…",
    java: "boolean already = signupRepository.existsByShiftIdAndVolunteerId(3L, 1L);",
    sql: "select s1_0.id\nfrom signups s1_0\nwhere s1_0.shift_id=? and s1_0.volunteer_id=?\nfetch first ? rows only",
    note: "`And` joins conditions. The service can use this to answer **409 Conflict** for a double sign-up. (How \"only the first row\" is written depends on the database.)",
  },
  {
    label: "findByShiftDateAfter…",
    java: "List<Shift> upcoming = shiftRepository\n    .findByShiftDateAfterOrderByShiftDateAsc(LocalDate.of(2026, 12, 6));",
    sql: `select ${COLS}\nfrom shifts s1_0\nwhere s1_0.shift_date>?\norder by s1_0.shift_date`,
    note: "`After` becomes `>`, `OrderBy…Asc` becomes ORDER BY. Handy, but once a name grows longer than this, switch to `@Query`.",
  },
  {
    label: "⚠ Loop over sign-ups (N + 1)",
    java: "for (Signup g : signupRepository.findAll()) {\n    System.out.println(g.getShift().getTitle());\n}",
    sql: "select s1_0.id,s1_0.hours,s1_0.shift_id,s1_0.volunteer_id from signups s1_0\n\nselect ... from shifts s1_0 where s1_0.id=?   -- shift 1\nselect ... from shifts s1_0 where s1_0.id=?   -- shift 3\nselect ... from shifts s1_0 where s1_0.id=?   -- shift 4\nselect ... from shifts s1_0 where s1_0.id=?   -- shift 2",
    note: "**1 query for the list, then 1 more per shift** it touches: the N + 1 problem. With 8 sign-ups it is 5 queries; with 2,000 it could be hundreds, and nothing in the Java code looks wrong. Only the SQL log shows it.",
  },
  {
    label: "✓ The fix: join fetch",
    java: '@Query("select g from Signup g join fetch g.shift")\nList<Signup> findAllWithShift();',
    sql: "select g1_0.id,g1_0.hours,s1_0.id,s1_0.location,s1_0.shift_date,s1_0.slots,s1_0.title,g1_0.volunteer_id\nfrom signups g1_0\njoin shifts s1_0 on s1_0.id=g1_0.shift_id",
    note: "One query with a **JOIN** loads the sign-ups and their shifts together. This is the SQL chapter's JOIN, written for you from JPQL.",
  },
];

/** Pick a repository call and see roughly the SQL Hibernate sends for it (as printed with spring.jpa.show-sql). */
export function OrmViewer() {
  const [i, setI] = useState(0);
  const c = CALLS[i];
  return (
    <div className="wm-widget">
      <h4>🔁 Java call → SQL</h4>
      <div className="wm-row">
        {CALLS.map((x, k) => (
          <button key={k} className={`btn small${k === i ? " primary" : ""}`} onClick={() => setI(k)} aria-pressed={k === i}>{x.label}</button>
        ))}
      </div>
      <div className="wm-grid2" style={{ marginTop: 8 }}>
        <div>
          <div className="wm-label">You write (Java)</div>
          <pre className="wm-msg">{c.java}</pre>
        </div>
        <div>
          <div className="wm-label">Hibernate sends (SQL)</div>
          <pre className="wm-msg">{c.sql}</pre>
        </div>
      </div>
      <div className="callout"><Markdown>{c.note}</Markdown></div>
      <p className="small muted" style={{ margin: 0 }}>The SQL is close to what Hibernate 6 prints with <code>spring.jpa.show-sql=true</code>; aliases and formatting vary between versions and databases.</p>
    </div>
  );
}

/**
 * Exercises for the SQL chapter's playgrounds, one set per playground.
 * Checking: the student's SQL and the solution each run on a fresh copy of the volunteer database.
 * Read exercises compare the result rows (column names are ignored; row order only when `ordered`).
 * Write exercises compare the output of `check` after each has run.
 */

export type SqlExercise = {
  id: string;
  prompt: string;
  solution: string;
  hint: string;
  ordered?: boolean;
  /** For INSERT / UPDATE / DELETE: a SELECT whose output must match after running. */
  check?: string;
};

export const SQL_SETS: Record<string, { title: string; starter: string; exercises: SqlExercise[] }> = {
  select: {
    title: "Reading data",
    starter: "SELECT * FROM shifts;",
    exercises: [
      { id: "s1", prompt: "List every shift, with all columns.", solution: "SELECT * FROM shifts;", hint: "`*` means all columns." },
      { id: "s2", prompt: "Show only the **title** and **shift_date** of shifts with **more than 3** slots.", solution: "SELECT title, shift_date FROM shifts WHERE slots > 3;", hint: "Name the columns after SELECT, then add WHERE slots > 3." },
      { id: "s3", prompt: "Title and date of the shifts at **Community Hall**, earliest first.", solution: "SELECT title, shift_date FROM shifts WHERE location = 'Community Hall' ORDER BY shift_date;", ordered: true, hint: "Text goes in single quotes. ORDER BY shift_date sorts earliest first." },
      { id: "s4", prompt: "All columns of the shifts in **December 2026**, **latest first**.", solution: "SELECT * FROM shifts WHERE shift_date BETWEEN '2026-12-01' AND '2026-12-31' ORDER BY shift_date DESC;", ordered: true, hint: "BETWEEN '2026-12-01' AND '2026-12-31', then ORDER BY … DESC." },
      { id: "s5", prompt: "Name and email of volunteers whose name **starts with A**.", solution: "SELECT name, email FROM volunteers WHERE name LIKE 'A%';", hint: "LIKE 'A%': % stands for any text." },
      { id: "s6", prompt: "Names of volunteers with **no phone number**.", solution: "SELECT name FROM volunteers WHERE phone IS NULL;", hint: "A missing value is NULL, and you test it with IS NULL (not = NULL)." },
    ],
  },
  write: {
    title: "Changing data",
    starter: "INSERT INTO shifts (title, shift_date, location, slots)\nVALUES ('Beach clean-up', '2026-12-20', 'Sunset Beach', 5);",
    exercises: [
      { id: "w1", prompt: "Add a shift: **Beach clean-up** on **2026-12-20** at **Sunset Beach** with **5** slots.", solution: "INSERT INTO shifts (title, shift_date, location, slots) VALUES ('Beach clean-up', '2026-12-20', 'Sunset Beach', 5);", check: "SELECT title, shift_date, location, slots FROM shifts ORDER BY id", hint: "INSERT INTO shifts (columns…) VALUES (values…). Leave out id; the database picks it." },
      { id: "w2", prompt: "**Park clean-up** (id 2) now needs **8** volunteers. Change its slots.", solution: "UPDATE shifts SET slots = 8 WHERE id = 2;", check: "SELECT id, slots FROM shifts ORDER BY id", hint: "UPDATE shifts SET … WHERE id = 2. Without the WHERE, every shift changes." },
      { id: "w3", prompt: "Alex cancelled: delete **sign-up 8**.", solution: "DELETE FROM signups WHERE id = 8;", check: "SELECT * FROM signups ORDER BY id", hint: "DELETE FROM signups WHERE id = 8." },
      { id: "w4", prompt: "Everyone on the **Soup kitchen** shift (id 4) actually worked **5** hours. Update all their sign-ups in one statement.", solution: "UPDATE signups SET hours = 5 WHERE shift_id = 4;", check: "SELECT * FROM signups ORDER BY id", hint: "One UPDATE can change many rows: WHERE shift_id = 4." },
    ],
  },
  join: {
    title: "Combining tables",
    starter: "SELECT v.name, s.title\nFROM signups g\nJOIN volunteers v ON v.id = g.volunteer_id\nJOIN shifts s     ON s.id = g.shift_id;",
    exercises: [
      { id: "j1", prompt: "For each sign-up: the volunteer's **name** and the shift's **title**.", solution: "SELECT v.name, s.title FROM signups g JOIN volunteers v ON v.id = g.volunteer_id JOIN shifts s ON s.id = g.shift_id;", hint: "The starter query already does this. Run it, then try the next ones." },
      { id: "j2", prompt: "The **names** of everyone signed up for **Reading buddies**.", solution: "SELECT v.name FROM signups g JOIN volunteers v ON v.id = g.volunteer_id JOIN shifts s ON s.id = g.shift_id WHERE s.title = 'Reading buddies';", hint: "Join as in j1, then add WHERE s.title = 'Reading buddies'." },
      { id: "j3", prompt: "Every shift's **title** with the **names** of its volunteers, **including shifts nobody signed up for** (their name is NULL).", solution: "SELECT s.title, v.name FROM shifts s LEFT JOIN signups g ON g.shift_id = s.id LEFT JOIN volunteers v ON v.id = g.volunteer_id;", hint: "Start FROM shifts and use LEFT JOIN, so shifts without a match stay in the result." },
      { id: "j4", prompt: "The **title** and **date** of every shift **Amy** signed up for.", solution: "SELECT s.title, s.shift_date FROM signups g JOIN volunteers v ON v.id = g.volunteer_id JOIN shifts s ON s.id = g.shift_id WHERE v.name = 'Amy';", hint: "Same joins, WHERE v.name = 'Amy'." },
    ],
  },
  group: {
    title: "Summaries",
    starter: "SELECT s.title, COUNT(g.id) AS signed_up\nFROM shifts s\nLEFT JOIN signups g ON g.shift_id = s.id\nGROUP BY s.id, s.title;",
    exercises: [
      { id: "g1", prompt: "Number of sign-ups per shift (**title**, **count**), including shifts with 0.", solution: "SELECT s.title, COUNT(g.id) FROM shifts s LEFT JOIN signups g ON g.shift_id = s.id GROUP BY s.id, s.title;", hint: "The starter query. Why COUNT(g.id) and not COUNT(*)? Try both on Tree planting." },
      { id: "g2", prompt: "**Free slots** per shift: **title** and **slots minus the number of sign-ups**.", solution: "SELECT s.title, s.slots - COUNT(g.id) FROM shifts s LEFT JOIN signups g ON g.shift_id = s.id GROUP BY s.id, s.title, s.slots;", hint: "SELECT s.title, s.slots - COUNT(g.id) … and add s.slots to the GROUP BY." },
      { id: "g3", prompt: "The **titles** of the shifts that are **full**.", solution: "SELECT s.title FROM shifts s LEFT JOIN signups g ON g.shift_id = s.id GROUP BY s.id, s.title, s.slots HAVING COUNT(g.id) >= s.slots;", hint: "Group as in g2, then HAVING COUNT(g.id) >= s.slots." },
      { id: "g4", prompt: "Total **hours** per volunteer: **name** and the **sum** of their hours. (Sort it most hours first if you like; the order is not checked.)", solution: "SELECT v.name, SUM(g.hours) FROM volunteers v JOIN signups g ON g.volunteer_id = v.id GROUP BY v.id, v.name;", hint: "JOIN volunteers and signups, GROUP BY the volunteer, SUM(g.hours)." },
    ],
  },
};

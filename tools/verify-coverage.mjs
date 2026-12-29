// Nothing from the textbook may be missing: see src/content/sprints/s05-shop/coverage.ts.
// Usage: node --experimental-strip-types tools/verify-coverage.mjs   (from repo root)
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
const root = resolve(import.meta.dirname, "..");
const s05 = join(root, "src/content/sprints/s05-shop");
const { SECTIONS, PRACTICE } = await import(join(s05, "coverage.ts"));
const { CHEAT_CARDS } = await import(join(s05, "cheatsheet.ts"));
const { tickets } = await import(join(s05, "tickets.ts"));
let bad = 0;
const fail = (m) => { bad++; console.log("BAD", m); };

const cards = new Set(CHEAT_CARDS.map((c) => c.id));
const questions = new Set(tickets.flatMap((t) => t.blocks.flatMap((b) => ("id" in b ? [b.id] : []))));
const methods = new Set();
for (const t of tickets.filter((x) => !x.noCode)) {
  // A method counts only where the starter differs from the solution, i.e. the student really writes it.
  const dir = join(root, "tools/solutions", t.task.solution);
  const bodies = (src) => Object.fromEntries([...src.matchAll(/^    (?:@Override\s+)?public [^=;{]*?(\w+)\([^)]*\)[^{\n]*\{([^\n]*(?=\}$)|[\s\S]*?(?=^    \}$))/gm)].map((m) => [m[1] + m[0].slice(0, m[0].indexOf("{")).replace(/\s+/g, " "), [m[1], m[2].replace(/\s+/g, " ")]]));
  for (const n of readdirSync(dir)) {
    const start = Object.values(bodies(t.task.files.find((f) => f.path === n).content)).map(([k, b]) => k + b);
    for (const [k, b] of Object.values(bodies(readFileSync(join(dir, n), "utf8")))) if (!start.includes(k + b)) methods.add(`${t.id}.${k}`);
  }
}
const used = new Set();
const check = (what, refs) => refs.split(" ").forEach((r) => {
  used.add(r);
  if (!cards.has(r) && !questions.has(r) && !methods.has(r)) fail(`${what}: no such card, question or written method "${r}"`);
});

// 1. Every teaching section of the textbook (book order; practice pages and summaries left out).
const expected = { 1: [2, 3, 4, 5, 6], 2: [1, 2, 3, 4, 5, 6, 7, 8, 9], 3: [1, 2, 3, 4, 5, 6, 7], 4: [1, 2, 3, 4, 5], 5: [1, 2, 3, 4], 6: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 7: [1, 2, 3], 8: [1, 2, 3, 4, 5, 6, 7], 9: [1, 2], 10: [1, 2, 3, 4, 5, 6, 7] };
const have = new Set(Object.keys(SECTIONS).map((k) => k.split(" ")[0]));
for (const [u, list] of Object.entries(expected)) for (const s of list) if (!have.has(`${u}.${s}`)) fail(`section ${u}.${s} is missing`);
Object.entries(SECTIONS).forEach(([k, v]) => check(k, v));

// 2. Every Coding Practice exercise, each with at least one method the student writes.
const book = JSON.parse(readFileSync(join(root, "docs/csjava/exercises.json"), "utf8"));
const ids = book.filter((x) => (x.kind === "Coding Practice" && !x.file.includes("experiment")) || (x.kind === "Programming Challenge" && /^Unit[56]-/.test(x.unit))).map((x) => x.id);
const listed = Object.keys(PRACTICE).flatMap((k) => k.split(" "));
for (const id of ids) if (!listed.includes(id)) fail(`practice ${id} is missing`);
if (new Set(listed).size !== listed.length) fail("a practice exercise is listed twice");
for (const [k, v] of Object.entries(PRACTICE)) {
  check(k, v);
  if (!v.split(" ").some((r) => methods.has(r))) fail(`${k}: no written method`);
}

// 3. The other way round: a card nobody refers to is a point the map forgot.
for (const c of cards) if (!used.has(c)) fail(`card ${c} is not in the map`);
for (const m of methods) if (!used.has(m)) fail(`method ${m} is not in the map`);
console.log(`${Object.keys(SECTIONS).length} sections, ${listed.length} practice exercises (${ids.length} from the book's files), ${cards.size} cards, ${methods.size} written methods, ${questions.size} questions`);
process.exit(bad ? 1 : 0);

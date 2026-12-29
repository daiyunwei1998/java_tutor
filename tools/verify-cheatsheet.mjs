// Runs every cheat sheet example and compares its output (or the expected compile error / exception).
// Usage: node --experimental-strip-types tools/verify-cheatsheet.mjs   (from repo root, needs a JDK)
import { spawnSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
const { CHEAT_CARDS, CHEAT_PRELUDE } = await import(join(resolve(import.meta.dirname, ".."), "src/content/sprints/s05-shop/cheatsheet.ts"));
const base = "/tmp/verify-cheat";
rmSync(base, { recursive: true, force: true });
let bad = 0;
const ids = new Set();
for (const c of CHEAT_CARDS) {
  const fail = (m) => { bad++; console.log("BAD", c.id, m); };
  if (ids.has(c.id)) fail("duplicate id");
  ids.add(c.id);
  if (!c.code.includes("▢")) fail("no gap in code");
  if (c.opts && !c.opts.includes(c.a[0])) fail("answer not in options");
  const isMethod = /^(\/\*\*.*\*\/\s*)?static /.test(c.decl ?? "");
  const src = `import java.util.*;\n${CHEAT_PRELUDE}\n${c.decl && !isMethod ? c.decl : ""}\npublic class Main {\n${isMethod ? c.decl : ""}\npublic static void main(String[] args) {\n${c.ex}\n}\n}\n`;
  const dir = join(base, c.id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "Main.java"), src);
  const javac = spawnSync("javac", ["-encoding", "UTF-8", "-d", dir, join(dir, "Main.java")], { encoding: "utf8" });
  if (c.err === "compile") { if (javac.status === 0) fail("compiled, but should not"); continue; }
  if (javac.status !== 0) { fail(javac.stderr.split("\n").filter((l) => l.includes("error")).join(" ")); continue; }
  const run = spawnSync("java", ["-cp", dir, "Main"], { encoding: "utf8" });
  if (c.err) { if (!run.stderr.includes(c.err)) fail(`expected ${c.err}`); }
  else if (run.stdout.trimEnd() !== c.out) fail(`expected ${JSON.stringify(c.out)}, got ${JSON.stringify(run.stdout.trimEnd())} ${run.stderr.split("\n").find((l) => l.startsWith("Exception")) ?? ""}`);
}
console.log(`${CHEAT_CARDS.length - bad}/${CHEAT_CARDS.length} cards ok`);
process.exit(bad ? 1 : 0);

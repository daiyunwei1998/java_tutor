// Checks every ticket: starter code compiles and runs, starter fails some tests, reference solution passes all.
// Usage: node --experimental-strip-types tools/verify-content.mjs   (from repo root, needs a JDK)
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync, copyFileSync, readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
const root = resolve(import.meta.dirname, "..");
// Every sprint folder has a tickets.ts exporting `tickets` (see src/content/registry.ts).
const sprintDir = join(root, "src/content/sprints");
const allTickets = [];
for (const d of readdirSync(sprintDir)) {
  // tickets.ts plus any extra tickets-*.ts files (e.g. tickets-filters.ts), each exporting `tickets`.
  if (!existsSync(join(sprintDir, d, "tickets.ts"))) continue;
  for (const f of readdirSync(join(sprintDir, d)).filter((n) => /^tickets(-[\w-]+)?\.ts$/.test(n)).sort()) {
    allTickets.push(...(await import(join(sprintDir, d, f))).tickets);
  }
}
const jars = join(root, "public/java");
const cp = `${jars}/tutor-runtime.jar:${jars}/ecj.jar`;
const bridge = (...a) => JSON.parse(execFileSync("java", ["-Dstdout.encoding=UTF-8", "-cp", cp, "tutor.Bridge", ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim().split("\n").pop());
let failed = false;
for (const t of allTickets) {
  if (t.noCode) continue;
  for (const variant of ["starter", "solution"]) {
    const dir = join("/tmp", "verify", t.id, variant) + "/";
    rmSync(dir, { recursive: true, force: true }); mkdirSync(dir + "src", { recursive: true });
    for (const f of t.task.files) writeFileSync(dir + "src/" + f.path, f.content);
    // Reference solution: tools/solutions/<task.solution or mainClass>.java replaces the file with the same class name;
    // a folder tools/solutions/<task.solution>/ replaces every file it contains.
    const sol = t.task.solution ?? t.task.mainClass;
    if (variant === "solution") {
      const solDir = join(root, "tools/solutions", sol);
      if (existsSync(solDir) && statSync(solDir).isDirectory()) {
        for (const n of readdirSync(solDir).filter((n) => n.endsWith(".java"))) copyFileSync(join(solDir, n), dir + "src/" + n);
      } else copyFileSync(solDir + ".java", dir + "src/" + sol.split("/").pop() + ".java");
    }
    const comp = bridge("compile", dir + "src/", dir + "out/", t.task.files.map((f) => f.path).join(" "), `${jars}/tutor-runtime.jar`, `${jars}/jdk-api.jar`);
    if (!comp.ok) { console.log(t.id, variant, "COMPILE FAIL", comp.diagnostics); failed = true; continue; }
    const tests = bridge("test", dir + "out/", t.task.testClass).tests;
    const passed = tests.filter((x) => x.passed).length;
    const labelsOk = tests.every((x) => t.task.testLabels[x.name]);
    const run = variant === "starter" ? bridge("run", dir + "out/", t.task.mainClass) : { status: "-" };
    const ok = (variant === "solution" || t.task.review ? passed === tests.length : passed < tests.length) && labelsOk && run.status !== "runtime_error";
    if (!ok) failed = true;
    console.log(`${ok ? "OK " : "BAD"} ${t.id} ${variant}: ${passed}/${tests.length} passed, labels ${labelsOk ? "ok" : "MISSING"}, main=${run.status}`);
    if (variant === "starter") console.log("    stdout:", JSON.stringify(run.stdout));
  }
}
// "Change one line" questions: make the change in the reference solution and compare with what the question says.
let twists = 0;
for (const t of allTickets) {
  for (const b of t.blocks.filter((x) => x.type === "predict" && x.twist)) {
    twists++;
    const { file, from, to, run, expect } = b.twist;
    const dir = join("/tmp", "verify", t.id, b.id) + "/";
    rmSync(dir, { recursive: true, force: true }); mkdirSync(dir + "src", { recursive: true });
    const solDir = join(root, "tools/solutions", t.task.solution);
    const files = Object.fromEntries(t.task.files.map((f) => [f.path, f.content]));
    for (const n of readdirSync(solDir)) files[n] = readFileSync(join(solDir, n), "utf8");
    if (files[file]?.split(from).length !== 2) { console.log("BAD", b.id, "`from` must appear exactly once in", file); failed = true; continue; }
    files[file] = files[file].replace(from, () => to);
    files["Try.java"] = `import java.util.*;\npublic class Try { public static void main(String[] args) {\n${run}\n} }\n`;
    for (const [n, c] of Object.entries(files)) writeFileSync(dir + "src/" + n, c);
    const comp = bridge("compile", dir + "src/", dir + "out/", Object.keys(files).join(" "), `${jars}/tutor-runtime.jar`, `${jars}/jdk-api.jar`);
    let got = "compile";
    if (comp.ok) {
      const r = bridge("run", dir + "out/", "Try");
      got = r.status === "runtime_error" ? (JSON.stringify(r).match(/\w+(Exception|Error)\b/) ?? ["?"])[0] : r.stdout.trimEnd();
    }
    if (got !== expect) { console.log("BAD", b.id, "expected", JSON.stringify(expect), "got", JSON.stringify(got)); failed = true; }
  }
}
// Fill-in code: with the first answer in every blank it must be part of the solution file.
let clozes = 0;
const squeeze = (s) => s.replace(/\s+/g, "");
for (const t of allTickets) {
  for (const b of t.blocks.filter((x) => x.type === "cloze")) {
    clozes++;
    const parts = b.code.split("▢");
    if (parts.length !== b.blanks.length + 1) { console.log("BAD", b.id, "number of blanks"); failed = true; continue; }
    if (!b.file) continue;
    const filled = parts.map((p, i) => p + (i < b.blanks.length ? [b.blanks[i].a].flat()[0] : "")).join("");
    if (!squeeze(readFileSync(join(root, "tools/solutions", t.task.solution, b.file), "utf8")).includes(squeeze(filled))) { console.log("BAD", b.id, "filled-in code is not in", b.file); failed = true; }
  }
  for (const b of t.blocks.filter((x) => x.type === "anatomy")) {
    if ((b.code.match(/⟦/g) ?? []).length !== b.parts.length) { console.log("BAD", b.id, "number of parts"); failed = true; }
  }
}
console.log(`${clozes} fill-in codes checked`);
console.log(`${twists} "change one line" questions checked`);
process.exit(failed ? 1 : 0);

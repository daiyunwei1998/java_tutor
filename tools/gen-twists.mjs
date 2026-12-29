// Builds src/content/sprints/s05-shop/twists.gen.json: everything a "change one line" question must show so it can be
// answered on its own. For each question: the fields, the whole method(s) with the change in place, and the value of
// every variable, recorded by really running the original program with the step recorder. Plus the solution files,
// so the page can run both versions.
// Usage: node --experimental-strip-types tools/gen-twists.mjs [--check]   (from repo root, needs a JDK)
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
const root = resolve(import.meta.dirname, "..");
const s05 = join(root, "src/content/sprints/s05-shop");
const { tickets } = await import(join(s05, "tickets.ts"));
const jars = join(root, "public/java");
const cp = `${jars}/tutor-runtime.jar:${jars}/ecj.jar`;
const bridge = (...a) => JSON.parse(execFileSync("java", ["-Dstdout.encoding=UTF-8", "-cp", cp, "tutor.Bridge", ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1 << 28 }).trim().split("\n").pop());

/** Members of a class in our formatting: 4-space indentation, one-liners or a closing "    }". 0-based line ranges. */
function members(lines) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^    (?:public|private|protected).*?(\w+)\(.*\)\s*\{(.*\})?\s*$/);
    if (m) {
      let end = i;
      if (!m[2]) while (lines[end] !== "    }") end++;
      const start = lines[i - 1]?.trim() === "@Override" ? i - 1 : i;
      out.push({ name: m[1], start, sig: i, end });
      i = end;
    } else if (/^    private [^(]*;/.test(lines[i]) || /^    private .*= .*;/.test(lines[i])) out.push({ field: true, start: i, sig: i, end: i });
  }
  return out;
}

function show(v, heap) {
  if (v.t !== "r") return v.v ?? "null";
  const o = heap.find((h) => h.id === v.id);
  if (!o) return "物件";
  if (o.items) {
    const items = o.items.map((x) => show(x, heap));
    return `[${items.join(", ")}]`;
  }
  return `一個 ${o.type}`;
}
const push = (map, k, v) => { const a = (map[k] ??= []); if (a[a.length - 1] !== v) a.push(v); };
const short = (a) => (a.length > 5 ? [...a.slice(0, 3), "…", a[a.length - 1]] : a).join(" → ");

const out = { files: {}, twists: {} };
for (const t of tickets.filter((x) => !x.noCode)) {
  const solDir = join(root, "tools/solutions", t.task.solution);
  const files = {};
  for (const n of readdirSync(solDir).sort()) files[n] = readFileSync(join(solDir, n), "utf8");
  out.files[t.id] = files;
  for (const b of t.blocks.filter((x) => x.type === "predict" && x.twist)) {
    const { file, from, to, run, also = [] } = b.twist;
    const before = files[file].split("\n");
    const after = files[file].replace(from, () => to).split("\n");
    let a = 0;
    while (before[a] === after[a]) a++;
    let z = 0;
    while (z < before.length - a && z < after.length - a && before[before.length - 1 - z] === after[after.length - 1 - z]) z++;
    const delEnd = before.length - z; // changed lines of the original: [a, delEnd)
    const added = after.slice(a, after.length - z);

    // Run the original and record every variable at every line.
    const dir = join("/tmp", "gen-twists", b.id) + "/";
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir + "src", { recursive: true });
    const all = { ...files, "Try.java": `import java.util.*;\npublic class Try { public static void main(String[] args) {\n${run}\n} }\n` };
    const names = Object.keys(all);
    for (const [n, c] of Object.entries(all)) writeFileSync(dir + "src/" + n, c);
    bridge("instrument", dir + "src/", dir + "isrc/", names.join(" "));
    const comp = bridge("compile", dir + "isrc/", dir + "iout/", names.join(" "), `${jars}/tutor-runtime.jar`, `${jars}/jdk-api.jar`);
    if (!comp.ok) throw new Error(`${b.id}: ${comp.diagnostics}`);
    const steps = bridge("trace", dir + "iout/", "Try", "true").steps;
    const log = []; // { file, line, vars } in the order things happened
    for (const s of steps) {
      const f = s.frames.filter((x) => !x.static).pop();
      if (!f || !names[s.file]) continue;
      const vars = {};
      for (const v of f.vars) {
        if (v.name !== "this") vars[v.name] = show(v.v, s.heap);
        else for (const x of s.heap.find((h) => h.id === v.v.id)?.fields ?? []) vars[`this.${x.name}`] = show(x.v, s.heap);
      }
      log.push({ file: names[s.file], line: s.line - 1, vars });
    }

    /** One member as display lines. `changed`: put the change in. */
    const view = (fileName, m, changed) => {
      const src = files[fileName].split("\n");
      const here = log.filter((x) => x.file === fileName && x.line >= m.start && x.line <= m.end);
      const all = {};
      for (const x of here) for (const [k, v] of Object.entries(x.vars)) push(all, k, v);
      const isCtor = fileName === `${m.name}.java`;
      const entry = Object.fromEntries(Object.entries(here[0]?.vars ?? {}).filter(([k]) => !isCtor || !k.startsWith("this.")));
      // Up to the first arrival at the changed lines both versions do the same, so these values are true for both.
      const hunk = changed ? here.find((x) => x.line >= a && x.line < delEnd)?.vars ?? entry : {};
      const lines = [];
      const line = (text, k, i) => ({ text, ...(k ? { k } : {}), ...(i === m.sig && !m.field ? { sig: true, vals: entry } : k && !m.field ? { vals: hunk } : {}) });
      for (let i = m.start; i <= m.end + 1; i++) {
        if (changed && i === Math.max(a, delEnd)) added.forEach((x) => lines.push(line(x, "add", /^    (public|private) /.test(x) ? m.sig : -1)));
        if (i <= m.end) lines.push(line(src[i], changed && i >= a && i < delEnd ? "del" : "", i));
      }
      return { lines, all: Object.fromEntries(Object.entries(all).map(([k, v]) => [k, short(v)])) };
    };
    const ms = members(before);
    const target = ms.find((m) => m.end >= a && m.start <= Math.max(a, delEnd - 1));
    if (!target) throw new Error(`${b.id}: the change is not inside a member`);
    const parts = [];
    const fields = ms.filter((m) => m.field && m !== target);
    const isStatic = /static/.test(before[target.sig]) && !target.field;
    if (fields.length && !isStatic) parts.push({ title: `${file} 的欄位`, lines: fields.map((m) => ({ text: before[m.start] })), all: {} });
    parts.push({ title: file, main: true, ...view(file, target, true) });
    for (const ref of also) {
      const [f, name] = ref.split(":");
      const m = members(files[f].split("\n")).find((x) => x.name === name);
      if (!m) throw new Error(`${b.id}: no method ${ref}`);
      parts.push({ title: f, ...view(f, m, false) });
    }
    out.twists[b.id] = parts;
  }
}
const path = join(s05, "twists.gen.json");
const text = JSON.stringify(out, null, 1) + "\n";
if (process.argv.includes("--check")) {
  const same = readFileSync(path, "utf8") === text;
  console.log(same ? "twists.gen.json is up to date" : "BAD twists.gen.json is out of date: run tools/gen-twists.mjs");
  process.exit(same ? 0 : 1);
}
writeFileSync(path, text);
console.log(`${Object.keys(out.twists).length} questions, ${Math.round(text.length / 1024)} KB`);

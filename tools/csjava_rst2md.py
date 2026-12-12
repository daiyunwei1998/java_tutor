"""Convert Runestone CSJava RST sources (Units 1-10) to Markdown for tutoring prep.

Usage: git clone https://github.com/RunestoneInteractive/csjava, then
  python -I tools/csjava_rst2md.py <csjava>/_sources docs/csjava
"""
import os
import re
import sys
import json

BASE = "https://runestone.academy/ns/books/published/csjava"
HEAD_CHARS = "=-~^:*+#\"'`._"


def indent_of(line):
    return len(line) - len(line.lstrip(" ")) if line.strip() else None


def dedent(lines):
    ind = [indent_of(l) for l in lines if l.strip()]
    if not ind:
        return [""] * len(lines)
    m = min(ind)
    return [l[m:] if l.strip() else "" for l in lines]


def strip_blank(lines):
    while lines and not lines[0].strip():
        lines = lines[1:]
    while lines and not lines[-1].strip():
        lines = lines[:-1]
    return lines


SUBS = {}


def inline(s):
    s = re.sub(r"\|([^|\n]+?)\|", lambda m: SUBS.get(m.group(1), m.group(1)), s)
    s = re.sub(r"``(.+?)``", r"`\1`", s)
    s = re.sub(r"`([^`<]+?)\s*<(https?://[^>]+)>`__?", r"[\1](\2)", s)
    s = re.sub(r"`([^`<]+?)\s*<([^>]+)>`__?", r"\1", s)
    s = re.sub(r":(?:ref|doc|term|numref)?:`([^`<]+?)(?:\s*<[^>]+>)?`", r"\1", s)
    s = re.sub(r"</?p>", "", s)
    s = re.sub(r"</?code>", "`", s)
    s = re.sub(r"<i>(.*?)</i>", r"*\1*", s)
    s = re.sub(r"<b>(.*?)</b>", r"**\1**", s)
    s = re.sub(r"<br\s*/?>", " ", s)
    return s


class Ctx:
    def __init__(self, unit, fname, url):
        self.unit = unit
        self.fname = fname
        self.url = url
        self.heading_chars = []
        self.path = []  # heading stack (level, title)
        self.exercises = []
        self.tab = None


def parse_block(lines, i, base_indent):
    """Return (option dict, body lines, args?, next index) for a directive starting at lines[i]."""
    j = i + 1
    block = []
    while j < len(lines):
        l = lines[j]
        if l.strip() and indent_of(l) <= base_indent:
            break
        block.append(l)
        j += 1
    block = dedent(block) if any(x.strip() for x in block) else block
    opts = {}
    k = 0
    while k < len(block) and not block[k].strip():
        k += 1
    while k < len(block):
        m = re.match(r"^:([A-Za-z_0-9-]+):\s*(.*)$", block[k])
        if not m:
            break
        key, val = m.group(1), m.group(2)
        k += 1
        # continuation lines of an option value
        while k < len(block) and block[k].startswith(" ") and block[k].strip() and not re.match(r"^:([A-Za-z_0-9-]+):", block[k].strip()):
            val += " " + block[k].strip()
            k += 1
        opts[key] = val
    body = block[k:]
    return opts, strip_blank(body), j


def section_label(ctx):
    return " > ".join(t for _, t in ctx.path)


def classify(ctx, ex_id, instr):
    p = section_label(ctx).lower()
    f = ctx.fname.lower()
    low = instr.lower()
    if ctx.tab and ctx.tab.lower().startswith("answer") or low.startswith("solution") or "solution to" in low[:60]:
        return "解答"
    if "practice" in f and "parsons" not in f and "mixed" not in f or "practice-coding" in f or f.startswith("ooPractice".lower()):
        return "Coding Practice"
    if "challenge" in p or "groupwork" in p:
        return "Programming Challenge"
    if re.search(r"frq|free ?response|selfdivisor|sound|horsebarn|numbercube|climb|cookie|delimiters|scramble|stringformatter|grayimage|routecipher|trio|apline|time|steptracker|calendar", f):
        return "FRQ"
    if "lab" in f or "magpie" in f:
        return "Lab"
    return "課文內練習"


def convert(lines, ctx, out, depth=0):
    i = 0
    n = len(lines)
    while i < n:
        line = lines[i]
        s = line.strip()
        # heading: text line followed by underline (optionally overline)
        if s and i + 1 < n and re.fullmatch(r"([" + re.escape(HEAD_CHARS) + r"])\1{2,}", lines[i + 1].strip() or "x") and indent_of(line) == 0 and not s.startswith(".."):
            ch = lines[i + 1].strip()[0]
            if ch not in ctx.heading_chars:
                ctx.heading_chars.append(ch)
            lvl = ctx.heading_chars.index(ch) + 1
            title = inline(s)
            ctx.path = [p for p in ctx.path if p[0] < lvl] + [(lvl, title)]
            out.append("")
            out.append("#" * min(lvl + 1, 6) + " " + title)
            out.append("")
            i += 2
            continue
        if re.fullmatch(r"([" + re.escape(HEAD_CHARS) + r"])\1{2,}", s or "x") and i + 2 < n and re.fullmatch(r"([" + re.escape(HEAD_CHARS) + r"])\1{2,}", lines[i + 2].strip() or "x"):
            # overline style heading
            ch = s[0] + "o"
            if ch not in ctx.heading_chars:
                ctx.heading_chars.append(ch)
            lvl = ctx.heading_chars.index(ch) + 1
            title = inline(lines[i + 1].strip())
            ctx.path = [p for p in ctx.path if p[0] < lvl] + [(lvl, title)]
            out += ["", "#" * min(lvl + 1, 6) + " " + title, ""]
            i += 3
            continue
        m = re.match(r"^(\s*)\.\. ([A-Za-z_-]+)::\s*(.*)$", line)
        if m:
            ind = len(m.group(1))
            name, arg = m.group(2), m.group(3).strip()
            opts, body, j = parse_block(lines, i, ind)
            handle_directive(name, arg, opts, body, ctx, out, depth)
            i = j
            continue
        m = re.match(r"^(\s*)\.\.(\s.*)?$", line)
        if m and not re.match(r"^\s*\.\. _", line) and not re.match(r"^\s*\.\. \|", line):
            # comment block: skip it and its indented continuation
            ind = len(m.group(1))
            j = i + 1
            while j < n and (not lines[j].strip() or indent_of(lines[j]) > ind):
                j += 1
            if re.match(r"^\s*\.\.\s+\.\. tab::\s*Answer", line):
                # answer tab commented out on the website: keep it for the tutor
                blk = [" " * (ind + 2) + line[ind + 2:]] + lines[i + 1:j]
                sub = []
                old = ctx.tab
                ctx.tab = "Answer"
                convert(strip_blank(dedent(blk)), ctx, sub, depth + 1)
                ctx.tab = old
                out += ["", "**【解答（網站上隱藏）】**", *sub, ""]
            i = j
            continue
        if re.match(r"^\s*\.\. (_|\|)", line):
            ind = indent_of(line)
            j = i + 1
            while j < n and (not lines[j].strip() or indent_of(lines[j]) > ind):
                j += 1
            i = j
            continue
        if s.endswith("::") and not s.startswith(".."):
            # literal block follows
            txt = s[:-2].rstrip()
            if txt:
                out.append(inline(line.rstrip()[:-1]))
            j = i + 1
            blk = []
            base = indent_of(line) or 0
            while j < n and (not lines[j].strip() or indent_of(lines[j]) > base):
                blk.append(lines[j])
                j += 1
            blk = strip_blank(dedent(blk))
            if blk:
                out += ["```", *blk, "```"]
            i = j
            continue
        out.append(inline(line.rstrip()))
        i += 1


def fence(code, lang="java"):
    code = strip_blank(dedent(code))
    return ["```" + lang, *code, "```"]


def handle_directive(name, arg, opts, body, ctx, out, depth):
    if name in ("qnum", "raw", "disqus", "poll", "highlight", "index", "timed", "chapter", "subchapter", "datafile", "selectquestion"):
        if name == "datafile":
            out += ["", f"**資料檔 `{arg}`**", *fence(body, "")]
        if name == "selectquestion":
            out += ["", f"> （隨機抽題 `{arg}`：{opts.get('fromid', '')}）"]
        return
    if name == "toctree":
        for f in body:
            f = f.strip()
            if f and not f.startswith(":"):
                ctx.subfiles.append(f)
        return
    if name in ("code-block", "code", "sourcecode"):
        out += ["", *fence(body, arg or "java"), ""]
        return
    if name in ("image", "figure"):
        url = f"{BASE}/{ctx.unit}/{arg}" if not arg.startswith("http") else arg
        alt = opts.get("alt", "")
        out += ["", f"![{inline(alt)}]({url})"]
        cap = [inline(x) for x in body if x.strip()]
        if cap:
            out.append("*" + " ".join(cap) + "*")
        out.append("")
        return
    if name == "youtube":
        out += ["", f"▶ 影片：https://www.youtube.com/watch?v={arg}", ""]
        return
    if name == "video":
        out += ["", f"▶ 影片：{arg}", ""]
        return
    if name in ("note", "tip", "warning", "admonition", "important", "reveal", "tabbed", "tab", "table"):
        label = {"note": "Note", "tip": "Tip", "warning": "Warning", "important": "Important",
                 "admonition": arg, "reveal": "Reveal（" + opts.get("showtitle", arg) + "）", "tab": "Tab：" + arg,
                 "tabbed": None, "table": arg}.get(name)
        sub = []
        old_tab = ctx.tab
        if name == "tab":
            ctx.tab = arg
        convert(body, ctx, sub, depth + 1)
        ctx.tab = old_tab
        if name in ("note", "tip", "warning", "important", "admonition"):
            out += ["", f"> **{label}**"] + ["> " + x if x else ">" for x in sub] + [""]
        elif label:
            out += ["", f"**【{label}】**", *sub, ""]
        else:
            out += sub
        return
    if name == "activecode":
        text = "\n".join(body)
        parts = re.split(r"^\s*~~~~\s*$", text, maxsplit=1, flags=re.M)
        if len(parts) == 2:
            instr, rest = parts
        else:
            instr, rest = "", parts[0]
        tparts = re.split(r"^\s*====\s*$", rest, maxsplit=1, flags=re.M)
        code = tparts[0].split("\n")
        tests = tparts[1].split("\n") if len(tparts) > 1 else []
        instr_lines = strip_blank(dedent(instr.split("\n")))
        instr_md = []
        convert(instr_lines, ctx, instr_md, depth + 1)
        instr_txt = " ".join(x.strip() for x in instr_md if x.strip())
        kind = classify(ctx, arg, instr_txt)
        lang = opts.get("language", "java")
        has_tests = bool([t for t in tests if t.strip()])
        out += ["", f"**▶ ActiveCode `{arg}`**（{kind}{'，有自動測試' if has_tests else ''}）", ""]
        out += instr_md
        out += fence(code, lang)
        if has_tests:
            out += ["", "<details><summary>自動測試</summary>", "", *fence(tests, lang), "", "</details>"]
        out.append("")
        ctx.exercises.append({
            "unit": ctx.unit, "file": ctx.fname, "section": section_label(ctx), "id": arg,
            "kind": kind, "tests": has_tests, "prompt": instr_txt, "code": "\n".join(strip_blank(dedent(code))),
            "url": ctx.url,
        })
        return
    if name == "parsonsprob":
        text = "\n".join(body)
        q, _, blocks = text.partition("-----")
        qlines = []
        convert(strip_blank(dedent(q.split("\n"))), ctx, qlines, depth + 1)
        bl = [b for b in re.split(r"^\s*=====\s*$", blocks, flags=re.M)]
        out += ["", f"**🧩 Mixed Up（Parsons）`{arg}`**", "", *qlines, "", "正確順序（標 ✗ 的是干擾方塊）："]
        code = []
        for b in bl:
            bls = b.split("\n")
            distract = any("#distractor" in x or "#paired" in x for x in bls)
            bls = [re.sub(r"\s*#(distractor|paired).*$", "", x) for x in bls]
            bls = strip_blank(bls)
            if not bls:
                continue
            if distract:
                code += ["// ✗ 干擾方塊：" + bls[0].strip()] + ["//   " + x.strip() for x in bls[1:]]
            else:
                code += bls
        out += ["```java", *code, "```", ""]
        ctx.exercises.append({"unit": ctx.unit, "file": ctx.fname, "section": section_label(ctx), "id": arg,
                              "kind": "Mixed Up", "tests": False,
                              "prompt": " ".join(x.strip() for x in qlines if x.strip()),
                              "code": "\n".join(code), "url": ctx.url})
        return
    if name == "mchoice":
        qlines = []
        convert(body, ctx, qlines, depth + 1)
        correct = [c.strip() for c in opts.get("correct", "").split(",")]
        out += ["", f"**❓ 選擇題 `{arg}`**", "", *qlines, ""]
        for letter in "abcdefghij":
            a = opts.get("answer_" + letter)
            if a is None:
                continue
            mark = "✔" if letter in correct else "　"
            fb = opts.get("feedback_" + letter, "")
            out.append(f"- {mark} ({letter}) {inline(a)}  — *{inline(fb)}*")
        out.append("")
        return
    if name in ("fillintheblank", "clickablearea", "dragndrop", "shortanswer"):
        label = {"fillintheblank": "填空題", "clickablearea": "點選題", "dragndrop": "配對題", "shortanswer": "簡答題"}[name]
        sub = []
        if name == "dragndrop":
            pairs = [(k, v) for k, v in opts.items() if k.startswith("match_")]
            convert(body, ctx, sub, depth + 1)
            out += ["", f"**✏️ {label} `{arg}`**", *sub]
            for _, v in pairs:
                a, _, b = v.partition("|||")
                out.append(f"- {inline(a.strip())} ↔ {inline(b.strip())}")
            out.append("")
            return
        if name == "clickablearea":
            out += ["", f"**✏️ {label} `{arg}`**：{inline(opts.get('question', ''))}",
                    "（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）", "```java"]
            out += [x for x in dedent(body)]
            out += ["```", ""]
            return
        if name == "fillintheblank":
            q = [x for x in body]
            ans = []
            rest = []
            k = 0
            while k < len(q):
                mm = re.match(r"^-\s+:(.+?):\s*(.*)$", q[k].strip())
                if mm:
                    ans.append(f"- 答案（regex）`{mm.group(1)}`：{inline(mm.group(2))}")
                    k += 1
                    while k < len(q) and q[k].strip() and re.match(r"^\s*:", q[k]):
                        k += 1
                    continue
                rest.append(q[k])
                k += 1
            convert(rest, ctx, sub, depth + 1)
            out += ["", f"**✏️ {label} `{arg}`**", *sub, *ans, ""]
            return
        convert(body, ctx, sub, depth + 1)
        out += ["", f"**✏️ {label} `{arg}`**", *sub, ""]
        return
    # unknown directive: keep body as text
    sub = []
    convert(body, ctx, sub, depth + 1)
    out += [f"<!-- {name} {arg} -->", *sub]


def read_toctree(path):
    files = []
    with open(path, encoding="utf-8") as f:
        lines = f.read().split("\n")
    in_t = False
    for l in lines:
        if l.strip().startswith(".. toctree::"):
            in_t = True
            continue
        if in_t:
            if l.strip() and not l.startswith(" "):
                in_t = False
                continue
            t = l.strip()
            if t and not t.startswith(":"):
                files.append(t)
    return files


def render_file(src_dir, unit, fname, exercises, seen):
    path = os.path.join(src_dir, unit, fname)
    if not os.path.exists(path) or fname in seen:
        return []
    seen.add(fname)
    with open(path, encoding="utf-8") as f:
        lines = f.read().replace("\t", "    ").split("\n")
    url = f"{BASE}/{unit}/{fname[:-4]}.html"
    SUBS.clear()
    text = "\n".join(lines)
    for m in re.finditer(r"^\.\. \|([^|]+)\|\s+(\w+)::\s*(.*)$((?:\n(?:[ \t]+.*|\s*))*)", text, re.M):
        nm, kind, arg, rest = m.group(1), m.group(2), m.group(3), m.group(4)
        href = re.search(r'href\s*=\s*"([^"]+)"', arg + rest)
        if kind == "image":
            SUBS[nm] = ""
        elif href:
            SUBS[nm] = f"[{nm}]({href.group(1)})"
    ctx = Ctx(unit, fname, url)
    ctx.subfiles = []
    out = [f"<!-- source: {unit}/{fname} -->", f"[原網頁]({url})"]
    convert(lines, ctx, out)
    exercises.extend(ctx.exercises)
    for sf in ctx.subfiles:
        out += ["", "---", ""] + render_file(src_dir, unit, sf, exercises, seen)
    return out


def tidy(lines):
    out = []
    for l in lines:
        if not l.strip() and out and not out[-1].strip():
            continue
        out.append(l.rstrip())
    return "\n".join(out).strip() + "\n"


def main():
    src, dst = sys.argv[1], sys.argv[2]
    os.makedirs(dst, exist_ok=True)
    units = sorted([d for d in os.listdir(src) if re.match(r"Unit(\d+)-", d) and 1 <= int(re.match(r"Unit(\d+)", d).group(1)) <= 10],
                   key=lambda d: int(re.match(r"Unit(\d+)", d).group(1)))
    all_ex = []
    for unit in units:
        num = int(re.match(r"Unit(\d+)", unit).group(1))
        main_files = read_toctree(os.path.join(src, unit, "toctree.rst"))
        seen = {"toctree.rst"}
        ex_main, ex_extra = [], []
        body = []
        for f in main_files:
            body += ["", "---", ""] + render_file(src, unit, f, ex_main, seen)
        extras = sorted(f for f in os.listdir(os.path.join(src, unit)) if f.endswith(".rst") and f not in seen)
        extra_body = []
        for f in extras:
            extra_body += ["", "---", ""] + render_file(src, unit, f, ex_extra, seen)
        title = unit
        udir = os.path.join(dst, f"Unit{num:02d}")
        os.makedirs(udir, exist_ok=True)
        with open(os.path.join(udir, f"Unit{num}_課程內容.md"), "w", encoding="utf-8") as f:
            f.write(tidy([f"# {title}：課程內容（本書正式章節，依目錄順序）", "",
                          "來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。", ""] + body))
        if extra_body:
            with open(os.path.join(udir, f"Unit{num}_額外_FRQ與Labs.md"), "w", encoding="utf-8") as f:
                f.write(tidy([f"# {title}：額外頁面（側欄的 FRQ、Labs、練習考）", ""] + extra_body))
        for e in ex_main:
            e["extra"] = False
        for e in ex_extra:
            e["extra"] = True
        exs = ex_main + ex_extra
        all_ex += exs
        # coding exercise file
        lines = [f"# {title}：Coding exercises 全集", "",
                 "每個 ActiveCode（可執行的 Java 程式題）與 Mixed Up（Parsons）題，依出現順序。類型：Programming Challenge／Coding Practice／課文內練習／FRQ／Lab；解答另外標出。", ""]
        lines += ["| # | 類型 | id | 小節 | 測試 | 題目（開頭） |", "|---|---|---|---|---|---|"]
        k = 0
        for e in exs:
            if e["kind"] == "解答":
                continue
            k += 1
            e["n"] = k
            p = e["prompt"].replace("|", "\\|")
            p = (p[:90] + "…") if len(p) > 90 else p
            sec = e["section"].split(" > ")[-1].replace("|", "\\|") if e["section"] else e["file"]
            lines.append(f"| {k} | {e['kind']}{'（額外頁）' if e['extra'] else ''} | `{e['id']}` | {sec} | {'✔' if e['tests'] else ''} | {p or '（無說明，見程式）'} |")
        lines.append("")
        for e in exs:
            head = f"## {e.get('n', '')}. `{e['id']}`（{e['kind']}）" if e["kind"] != "解答" else f"### ↳ 解答 `{e['id']}`"
            lines += ["", head, "", f"- 小節：{e['section']}", f"- 原網頁：{e['url']}", ""]
            if e["prompt"]:
                lines += [e["prompt"], ""]
            lines += ["```java", e["code"], "```"]
        with open(os.path.join(udir, f"Unit{num}_coding_exercises.md"), "w", encoding="utf-8") as f:
            f.write(tidy(lines))
    with open(os.path.join(dst, "exercises.json"), "w", encoding="utf-8") as f:
        json.dump(all_ex, f, ensure_ascii=False, indent=1)
    # stats
    from collections import Counter
    c = Counter((e["unit"], e["kind"], e["extra"]) for e in all_ex)
    for k_, v in sorted(c.items()):
        print(k_, v)


if __name__ == "__main__":
    main()

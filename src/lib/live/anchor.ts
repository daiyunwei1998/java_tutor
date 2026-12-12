"use client";

import type { EditorView } from "@codemirror/view";

/**
 * Layout-independent positions. Teacher and student render the same workspace, but their windows differ in size
 * (and a narrow window gets the phone layout), so pointers, highlights and scroll positions are sent relative to
 * *content*, never to screen coordinates:
 *
 * - text: a character offset inside a named content scope (`data-live-scope`, e.g. the lesson), plus a short quote
 *   of the text there. When the offset does not match on the other screen (different DOM around it), the quote is
 *   searched for and the nearest match is used, so a mark never lands on the wrong words.
 * - elements: a child-index path inside the scope (for buttons, images, canvases… that have no text).
 * - code: a character position inside the CodeMirror document.
 */

export type PointAnchor =
  | { k: "txt"; s: string; o: number; q: string; fx: number; fy: number }
  | { k: "el"; s: string; p: number[]; fx: number; fy: number }
  | { k: "cm"; file: string; pos: number; dx: number; dy: number }
  | { k: "win"; fx: number; fy: number };

export type RangeAnchor =
  | { k: "txt"; s: string; a: number; b: number; q: string }
  | { k: "cm"; file: string; from: number; to: number };

// ---------- the code editor (registered by CodePanel) ----------

let editor: { view: EditorView; file: string } | null = null;
export function registerEditor(view: EditorView | undefined, file: string) {
  editor = view ? { view, file } : null;
}
export const currentEditor = () => (editor && editor.view.dom.isConnected ? editor : null);

export const liveRoot = () => document.querySelector<HTMLElement>("[data-live-root]");

// ---------- DOM version: cached text indexes and resolved ranges are rebuilt after any change ----------

let domVersion = 0;
/** Starts counting DOM changes inside the workspace. Returns a stop function. */
export function watchDom(): () => void {
  const mo = new MutationObserver(() => void domVersion++);
  mo.observe(document.body, { subtree: true, childList: true, characterData: true });
  return () => mo.disconnect();
}

// ---------- scopes ----------

const SCOPE = "[data-live-scope]";

function scopeOf(node: Node, root: Element): { el: Element; key: string } {
  const start = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement;
  const el = start?.closest(SCOPE);
  if (el && root.contains(el)) return { el, key: el.getAttribute("data-live-scope") ?? "" };
  return { el: root, key: "" };
}

function findScope(key: string): Element | null {
  const root = liveRoot();
  if (!root) return null;
  if (!key) return root;
  // Prefer a visible copy (a layout can keep a hidden one around).
  const all = root.querySelectorAll(`[data-live-scope="${CSS.escape(key)}"]`);
  for (const el of Array.from(all)) if ((el as HTMLElement).offsetParent !== null || el.getClientRects().length) return el;
  return all[0] ?? null;
}

function pathOf(scope: Element, el: Element): number[] | null {
  const p: number[] = [];
  let cur: Element | null = el;
  while (cur && cur !== scope) {
    const parent: Element | null = cur.parentElement;
    if (!parent) return null;
    p.unshift(Array.prototype.indexOf.call(parent.children, cur));
    cur = parent;
  }
  return cur === scope ? p : null;
}

function resolve(scope: Element, p: number[]): Element | null {
  let cur: Element | null = scope;
  for (const i of p) {
    cur = cur?.children[i] ?? null;
    if (!cur) return null;
  }
  return cur;
}

// ---------- text index of a scope ----------

type TextIndex = { v: number; nodes: Text[]; starts: number[]; text: string };
const indexes = new WeakMap<Element, TextIndex>();

function textIndex(scope: Element): TextIndex {
  const hit = indexes.get(scope);
  if (hit && hit.v === domVersion) return hit;
  const nodes: Text[] = [];
  const starts: number[] = [];
  let text = "";
  const w = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode() as Text | null; n; n = w.nextNode() as Text | null) {
    if (!n.data.length) continue;
    nodes.push(n);
    starts.push(text.length);
    text += n.data;
  }
  const idx = { v: domVersion, nodes, starts, text };
  indexes.set(scope, idx);
  return idx;
}

/** Character offset of a DOM boundary point inside a scope (same counting as the text index). */
function offsetIn(scope: Element, node: Node, offset: number): number | null {
  try {
    const r = document.createRange();
    r.setStart(scope, 0);
    r.setEnd(node, offset);
    return r.toString().length;
  } catch {
    return null;
  }
}

/** The text node and offset of a character offset. `forward` picks the next node when the offset is on a seam. */
function locate(idx: TextIndex, off: number, forward: boolean): [Text, number] | null {
  const { nodes, starts } = idx;
  if (!nodes.length) return null;
  let lo = 0;
  let hi = nodes.length - 1;
  // the last node that starts at or before `off`
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (starts[mid] <= off) lo = mid;
    else hi = mid - 1;
  }
  let i = lo;
  if (!forward && i > 0 && starts[i] === off) i--; // end of the previous node, not the start of this one
  const n = nodes[i];
  return [n, Math.max(0, Math.min(off - starts[i], n.data.length))];
}

/** Where `q` really is: at `at` if it matches there, else the nearest occurrence, else null. */
function verify(text: string, at: number, q: string): number | null {
  if (!q) return at <= text.length ? at : null;
  if (text.startsWith(q, at)) return at;
  let best: number | null = null;
  for (let i = text.indexOf(q); i >= 0; i = text.indexOf(q, i + 1)) {
    if (best === null || Math.abs(i - at) < Math.abs(best - at)) best = i;
    if (i > at) break;
  }
  return best;
}

const QUOTE_MAX = 400;

// ---------- pointer ----------

function caretAt(x: number, y: number): [Node, number] | null {
  const d = document as Document & { caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null };
  if (d.caretPositionFromPoint) {
    const p = d.caretPositionFromPoint(x, y);
    return p ? [p.offsetNode, p.offset] : null;
  }
  const r = document.caretRangeFromPoint?.(x, y);
  return r ? [r.startContainer, r.startOffset] : null;
}

/** The box of one character, or null. */
function charRect(n: Text, i: number): DOMRect | null {
  if (i < 0 || i >= n.data.length) return null;
  const r = document.createRange();
  r.setStart(n, i);
  r.setEnd(n, i + 1);
  const rs = r.getClientRects();
  return rs.length ? rs[rs.length - 1] : null;
}

const within = (r: DOMRect, x: number, y: number, pad = 1) => x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;

export function encodePoint(x: number, y: number): PointAnchor {
  const root = liveRoot();
  const win: PointAnchor = { k: "win", fx: x / window.innerWidth, fy: y / window.innerHeight };
  if (!root) return win;
  const el = document.elementFromPoint(x, y);
  if (!el || !root.contains(el)) return win;
  const ed = currentEditor();
  if (ed && ed.view.contentDOM.parentElement?.contains(el)) {
    const pos = ed.view.posAtCoords({ x, y }, false);
    const c = ed.view.coordsAtPos(pos);
    if (c) return { k: "cm", file: ed.file, pos, dx: x - c.left, dy: y - c.top };
  }
  const scope = scopeOf(el, root);
  // Over text: point at the character, so the pointer lands on the same word however the lines wrap.
  const caret = caretAt(x, y);
  if (caret && caret[0].nodeType === Node.TEXT_NODE && el.contains(caret[0])) {
    const n = caret[0] as Text;
    for (const i of [caret[1], caret[1] - 1]) {
      const r = charRect(n, i);
      if (!r || !within(r, x, y)) continue;
      const o = offsetIn(scope.el, n, i);
      if (o === null) break;
      const q = textIndex(scope.el).text.slice(o, o + 16);
      return { k: "txt", s: scope.key, o, q, fx: r.width ? (x - r.left) / r.width : 0, fy: r.height ? (y - r.top) / r.height : 0 };
    }
  }
  const p = pathOf(scope.el, el);
  if (!p) return win;
  const r = el.getBoundingClientRect();
  return { k: "el", s: scope.key, p, fx: r.width ? (x - r.left) / r.width : 0, fy: r.height ? (y - r.top) / r.height : 0 };
}

/** Where an anchor is on this screen, and the element it is in (null when it does not exist here). */
function locatePoint(a: PointAnchor): { x: number; y: number; host: Element | null } | null {
  if (a.k === "win") return { x: a.fx * window.innerWidth, y: a.fy * window.innerHeight, host: null };
  if (a.k === "cm") {
    const ed = currentEditor();
    if (!ed || ed.file !== a.file || a.pos > ed.view.state.doc.length) return null;
    const c = ed.view.coordsAtPos(a.pos);
    return c ? { x: c.left + a.dx, y: c.top + a.dy, host: ed.view.scrollDOM } : null;
  }
  const scope = findScope(a.s);
  if (!scope) return null;
  if (a.k === "txt") {
    const idx = textIndex(scope);
    const o = verify(idx.text, a.o, a.q);
    const at = o === null ? null : locate(idx, o, true);
    const r = at && charRect(at[0], at[1]);
    if (!at || !r) return null;
    return { x: r.left + a.fx * r.width, y: r.top + a.fy * r.height, host: at[0].parentElement };
  }
  const el = resolve(scope, a.p);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (!r.width && !r.height) return null;
  return { x: r.left + a.fx * r.width, y: r.top + a.fy * r.height, host: el };
}

/** The visible box a point is clipped to: its pane, or the window. */
function clipBox(host: Element | null): { top: number; bottom: number; left: number; right: number } {
  const pane = host?.closest(".cm-scroller, [data-live-scroll]");
  const win = { top: 0, bottom: window.innerHeight, left: 0, right: window.innerWidth };
  if (!pane) return win;
  const r = pane.getBoundingClientRect();
  return { top: Math.max(r.top, 0), bottom: Math.min(r.bottom, win.bottom), left: Math.max(r.left, 0), right: Math.min(r.right, win.right) };
}

/**
 * Where to draw the other person's pointer. When what they point at is scrolled out of its pane on this screen,
 * the point is pinned to the pane's edge and `edge` says which way it is.
 */
export function decodePoint(a: PointAnchor): { x: number; y: number; edge: -1 | 0 | 1 } | null {
  const pt = locatePoint(a);
  if (!pt) return null;
  const box = clipBox(pt.host);
  const x = Math.min(Math.max(pt.x, box.left + 2), box.right - 2);
  if (pt.y < box.top) return { x, y: box.top + 4, edge: -1 };
  if (pt.y > box.bottom) return { x, y: box.bottom - 4, edge: 1 };
  return { x, y: pt.y, edge: 0 };
}

// ---------- ranges (highlights, selections) ----------

/** The current text selection as an anchor, or null (collapsed, in a form field, or outside the workspace). */
export function encodeSelection(): RangeAnchor | null {
  const root = liveRoot();
  const sel = window.getSelection();
  if (!root || !sel || sel.isCollapsed || sel.rangeCount === 0) return null;
  const range = sel.getRangeAt(0);
  if (!root.contains(range.commonAncestorContainer)) return null;
  const act = document.activeElement;
  if (act instanceof HTMLInputElement || act instanceof HTMLTextAreaElement) return null;
  const ed = currentEditor();
  if (ed && ed.view.dom.contains(range.commonAncestorContainer)) return null; // the editor reports its own selection
  const scope = scopeOf(range.commonAncestorContainer, root);
  const a = offsetIn(scope.el, range.startContainer, range.startOffset);
  const b = offsetIn(scope.el, range.endContainer, range.endOffset);
  if (a === null || b === null || b <= a) return null;
  const text = textIndex(scope.el).text;
  // Trim whitespace at both ends (a drag that starts in a margin selects the newline before a paragraph).
  let s = a;
  let e = b;
  while (s < e && /\s/.test(text[s])) s++;
  while (e > s && /\s/.test(text[e - 1])) e--;
  if (e <= s) return null;
  return { k: "txt", s: scope.key, a: s, b: e, q: text.slice(s, Math.min(e, s + QUOTE_MAX)) };
}

type Seg = { n: Text; s: number; e: number };
const resolved = new Map<string, { v: number; segs: Seg[] }>();

/** The text pieces a range covers. */
function segmentsOf(range: Range): Seg[] {
  const segs: Seg[] = [];
  const top = range.commonAncestorContainer;
  const push = (n: Text) => {
    const s = n === range.startContainer ? range.startOffset : 0;
    const e = n === range.endContainer ? range.endOffset : n.data.length;
    if (e > s) segs.push({ n, s, e });
  };
  if (top.nodeType === Node.TEXT_NODE) push(top as Text);
  else {
    const w = document.createTreeWalker(top, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode() as Text | null; n; n = w.nextNode() as Text | null) if (range.intersectsNode(n)) push(n);
  }
  return segs;
}

function resolveRange(a: RangeAnchor): Range | null {
  try {
    if (a.k === "cm") {
      const ed = currentEditor();
      if (!ed || ed.file !== a.file) return null;
      const len = ed.view.state.doc.length;
      const vp = ed.view.viewport;
      const from = Math.max(Math.min(a.from, len), vp.from);
      const to = Math.min(a.to, len, vp.to);
      if (to <= from) return null;
      const s = ed.view.domAtPos(from);
      const e = ed.view.domAtPos(to);
      const range = document.createRange();
      range.setStart(s.node, s.offset);
      range.setEnd(e.node, e.offset);
      return range;
    }
    if (a.k !== "txt") return null;
    const scope = findScope(a.s);
    if (!scope) return null;
    const idx = textIndex(scope);
    const at = verify(idx.text, a.a, a.q);
    if (at === null) return null; // the text is not on this screen (another step, a changed lesson…)
    const s = locate(idx, at, true);
    const e = locate(idx, at + (a.b - a.a), false);
    if (!s || !e) return null;
    const range = document.createRange();
    range.setStart(s[0], s[1]);
    range.setEnd(e[0], e[1]);
    return range;
  } catch {
    return null;
  }
}

/**
 * Screen rectangles of a range anchor: one per line of text, clipped to the pane each piece lives in.
 * Measured on the text itself (not on the elements around it), so a mark never grows into whole-block boxes, and
 * pieces on one line are joined so the highlighter color stays even with no gaps.
 */
export function rangeRects(a: RangeAnchor, cacheKey?: string): DOMRect[] {
  let segs: Seg[];
  // CodeMirror redraws lines while scrolling, so code ranges are resolved every frame.
  const hit = cacheKey && a.k !== "cm" ? resolved.get(cacheKey) : undefined;
  if (hit && hit.v === domVersion && hit.segs.every((g) => g.n.isConnected)) segs = hit.segs;
  else {
    const range = resolveRange(a);
    segs = range ? segmentsOf(range) : [];
    if (cacheKey && a.k !== "cm") resolved.set(cacheKey, { v: domVersion, segs });
  }
  const raw: DOMRect[] = [];
  const sub = document.createRange();
  for (const g of segs) {
    if (!/\S/.test(g.n.data.slice(g.s, g.e)) && g.n.parentElement?.closest("pre, .cm-line") == null) continue;
    sub.setStart(g.n, g.s);
    sub.setEnd(g.n, Math.min(g.e, g.n.data.length));
    const pane = g.n.parentElement?.closest(".cm-scroller, [data-live-scroll], pre");
    const clip = pane?.getBoundingClientRect();
    for (const r of Array.from(sub.getClientRects())) {
      if (r.width < 1 || r.height < 1) continue;
      if (!clip) {
        raw.push(r);
        continue;
      }
      const top = Math.max(r.top, clip.top);
      const bottom = Math.min(r.bottom, clip.bottom);
      const left = Math.max(r.left, clip.left);
      const right = Math.min(r.right, clip.right);
      if (bottom > top && right > left) raw.push(new DOMRect(left, top, right - left, bottom - top));
    }
  }
  return mergeLines(raw);
}

/** Joins boxes that sit on the same line and touch or overlap. */
function mergeLines(rs: DOMRect[]): DOMRect[] {
  type Box = { l: number; t: number; r: number; b: number };
  let boxes: Box[] = rs.map((r) => ({ l: r.left, t: r.top, r: r.right, b: r.bottom }));
  for (let changed = true; changed; ) {
    changed = false;
    const out: Box[] = [];
    for (const r of boxes.sort((p, q) => p.t - q.t || p.l - q.l)) {
      const mid = (r.t + r.b) / 2;
      const line = out.find((o) => mid > o.t && mid < o.b && r.l <= o.r + 12 && r.r >= o.l - 12);
      if (line) {
        line.l = Math.min(line.l, r.l);
        line.r = Math.max(line.r, r.r);
        line.t = Math.min(line.t, r.t);
        line.b = Math.max(line.b, r.b);
        changed = true;
      } else out.push({ ...r });
    }
    boxes = out;
  }
  return boxes.map((o) => new DOMRect(o.l, o.t, o.r - o.l, o.b - o.t));
}

export function forgetRange(cacheKey: string) {
  resolved.delete(cacheKey);
}

// ---------- scroll regions ----------
// A scroll position is sent as "this content is in the middle of the pane" (a code line, or a point in the
// lesson), and placed in the middle of the other screen's pane. With windows of different heights both people
// then see the part the sender is looking at, instead of the bottom of a tall screen being cut off on a short one.
// The phone layout scrolls the whole page instead of a pane; that is the region "page".

export type ScrollMsg = {
  region: string;
  edge?: "top" | "bottom";
  line?: { n: number; f: number };
  a?: PointAnchor;
};

/** The element that really scrolls the code: CodeMirror's own scroller or the wrapper around it. */
function editorScroller(view: EditorView): HTMLElement {
  for (let el: HTMLElement | null = view.scrollDOM; el && el !== document.body; el = el.parentElement) {
    const o = getComputedStyle(el).overflowY;
    if ((o === "auto" || o === "scroll") && el.scrollHeight > el.clientHeight + 1) return el;
    if (el.classList.contains("editor-wrap")) break;
  }
  return view.scrollDOM;
}

export function scrollRegionOf(target: EventTarget | null): { region: string; el: Element } | null {
  if (target === document) {
    const el = document.scrollingElement;
    return el && liveRoot() ? { region: "page", el } : null;
  }
  if (!(target instanceof Element)) return null;
  if (target.classList.contains("cm-scroller") || target.classList.contains("editor-wrap")) return { region: "editor", el: target };
  const name = target.getAttribute("data-live-scroll");
  return name && liveRoot()?.contains(target) ? { region: name, el: target } : null;
}

/** The visible part of a scroller, in screen coordinates (the page minus the sticky bars at the top). */
function viewBox(el: Element): { top: number; bottom: number; left: number; width: number } {
  if (el === document.scrollingElement) {
    let top = 0;
    for (const bar of Array.from(document.querySelectorAll<HTMLElement>(".ws-tabs, .topbar, header"))) {
      const pos = getComputedStyle(bar).position;
      const r = bar.getBoundingClientRect();
      if ((pos === "sticky" || pos === "fixed") && r.top <= top + 1 && r.height) top = Math.max(top, r.bottom);
    }
    return { top, bottom: window.innerHeight, left: 0, width: window.innerWidth };
  }
  const r = el.getBoundingClientRect();
  return { top: Math.max(r.top, 0), bottom: Math.min(r.bottom, window.innerHeight), left: r.left, width: r.width };
}

export function encodeScroll(region: string, el: Element): ScrollMsg {
  const max = el.scrollHeight - el.clientHeight;
  if (el.scrollTop <= 1) return { region, edge: "top" };
  if (el.scrollTop >= max - 1) return { region, edge: "bottom" };
  const box = viewBox(el);
  const cy = (box.top + box.bottom) / 2;
  if (region === "editor") {
    const ed = currentEditor();
    if (ed) {
      const h = cy - ed.view.documentTop;
      const block = ed.view.lineBlockAtHeight(h);
      return { region, line: { n: ed.view.state.doc.lineAt(block.from).number, f: block.height ? (h - block.top) / block.height : 0 } };
    }
  }
  // A point a little into the content, so it lands on text rather than on the margin.
  const a = encodePoint(box.left + Math.min(box.width * 0.3, 160), cy);
  return { region, a: a.k === "win" ? undefined : a };
}

function scrollableAncestor(el: Element | null): Element {
  const root = liveRoot();
  for (let cur = el; cur && cur !== document.body; cur = cur.parentElement) {
    const o = getComputedStyle(cur).overflowY;
    if ((o === "auto" || o === "scroll") && cur.scrollHeight > cur.clientHeight + 1) return cur;
    if (cur === root) break;
  }
  return document.scrollingElement ?? document.documentElement;
}

/** Applies a scroll message; returns the element it scrolled (to ignore the scroll event that follows). */
export function applyScroll(m: ScrollMsg): Element | null {
  const root = liveRoot();
  if (!root) return null;
  let el: Element | null = null;
  let target: number | null = null; // screen y that should end up in the middle
  if (m.region === "editor") {
    const ed = currentEditor();
    if (!ed) return null;
    el = editorScroller(ed.view);
    if (m.line) {
      const doc = ed.view.state.doc;
      const block = ed.view.lineBlockAt(doc.line(Math.min(Math.max(1, m.line.n), doc.lines)).from);
      target = ed.view.documentTop + block.top + m.line.f * block.height;
    }
  } else {
    const pt = m.a ? locatePoint(m.a) : null;
    const named = m.region !== "page" ? root.querySelector(`[data-live-scroll="${CSS.escape(m.region)}"]`) : null;
    if (pt?.host) el = scrollableAncestor(pt.host);
    else if (named && named.scrollHeight > named.clientHeight + 1) el = named;
    else if (m.edge) {
      // Top/bottom of a pane this screen shows differently (phone layout): scroll whatever holds the lesson.
      el = scrollableAncestor(findScope("lesson"));
    }
    if (pt) target = pt.y;
  }
  if (!el) return null;
  const max = el.scrollHeight - el.clientHeight;
  if (m.edge === "top") el.scrollTop = 0;
  else if (m.edge === "bottom") el.scrollTop = max;
  else if (target !== null) {
    const box = viewBox(el);
    el.scrollTop = Math.max(0, Math.min(max, el.scrollTop + target - (box.top + box.bottom) / 2));
  } else return null;
  return el;
}

// ---------- elements (button presses in visualizations) ----------

export function elementPath(el: Element): { s: string; p: number[] } | null {
  const root = liveRoot();
  if (!root) return null;
  const scope = scopeOf(el, root);
  const p = pathOf(scope.el, el);
  return p && { s: scope.key, p };
}

export function elementAt(a: { s?: string; p: number[] }): Element | null {
  const scope = findScope(a.s ?? "");
  return scope ? resolve(scope, a.p) : null;
}

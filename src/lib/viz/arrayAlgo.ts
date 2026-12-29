import type { ArrayAlgoId } from "@/content/types";

/** Step lists for the 1D-array visualizer. Each step is a full snapshot, so stepping back is trivial. */
export type AlgoStep = {
  a: number[];
  /** 0-based line of `code` that just ran; null = before the start. */
  line: number | null;
  /** Pointer names under a cell, e.g. { i: 0, min: 2 }. */
  ptr: Record<string, number>;
  /** Cells that are certain (sorted / found). */
  done: number[];
  /** Cells being compared or moved now. */
  hot: number[];
  /** Cells that can no longer hold the answer. */
  off: number[];
  vars: Record<string, string | number>;
  note: string;
};

type Algo = { label: string; code: string[]; target?: boolean; sorted?: boolean; sample: number[]; sampleTarget?: number; run: (a: number[], t: number) => AlgoStep[] };

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k);

function recorder(a: number[]) {
  const steps: AlgoStep[] = [];
  const rec = (line: number | null, note: string, s: Partial<AlgoStep> = {}) =>
    steps.push({ a: [...a], line, ptr: {}, done: [], hot: [], off: [], vars: {}, ...s, note });
  return { steps, rec };
}

export const ALGOS: Record<ArrayAlgoId, Algo> = {
  max: {
    label: "找最大",
    sample: [6, 3, 8, 1],
    code: ["int max = a[0];", "for (int i = 1; i < a.length; i++) {", "    if (a[i] > max) {", "        max = a[i];", "    }", "}"],
    run(a) {
      const { steps, rec } = recorder(a);
      rec(null, "想一想：走一遍的時候，要記住什麼？");
      let max = a[0];
      rec(0, `先把第一個當最大：max 是 ${max}。`, { hot: [0], vars: { max } });
      for (let i = 1; i < a.length; i++) {
        const bigger = a[i] > max;
        rec(2, `${a[i]} 比 ${max} 大嗎？${bigger ? "是。" : "不是，max 不變。"}`, { ptr: { i }, hot: [i], off: range(0, i), vars: { i, max } });
        if (bigger) {
          max = a[i];
          rec(3, `更新 max，變成 ${max}。`, { ptr: { i }, hot: [i], off: range(0, i), vars: { i, max } });
        }
      }
      rec(5, `走完了，最大是 ${max}。`, { done: [a.indexOf(max)], vars: { max } });
      return steps;
    },
  },
  find: {
    label: "一個一個找",
    sample: [6, 3, 8, 1],
    sampleTarget: 8,
    target: true,
    code: ["for (int i = 0; i < a.length; i++) {", "    if (a[i] == target) {", "        return i;", "    }", "}", "return -1;"],
    run(a, t) {
      const { steps, rec } = recorder(a);
      rec(null, `要找 ${t}。最多要看幾格？`, { vars: { target: t } });
      for (let i = 0; i < a.length; i++) {
        const hit = a[i] === t;
        rec(1, `a[${i}] 是 ${a[i]}，${hit ? "找到了。" : "不是，看下一個。"}`, { ptr: { i }, hot: [i], off: range(0, i), vars: { target: t, i } });
        if (hit) {
          rec(2, `回傳位置 ${i}，方法馬上結束。`, { ptr: { i }, done: [i], vars: { target: t, i } });
          return steps;
        }
      }
      rec(5, "全部看完都沒有，才回傳 -1。", { off: range(0, a.length), vars: { target: t } });
      return steps;
    },
  },
  binary: {
    label: "Binary search",
    sample: [1, 3, 6, 8, 9, 12, 15],
    sampleTarget: 12,
    target: true,
    sorted: true,
    code: ["int lo = 0, hi = a.length - 1;", "while (lo <= hi) {", "    int mid = (lo + hi) / 2;", "    if (a[mid] == target) return mid;", "    if (a[mid] < target) lo = mid + 1;", "    else hi = mid - 1;", "}", "return -1;"],
    run(a, t) {
      const { steps, rec } = recorder(a);
      let lo = 0;
      let hi = a.length - 1;
      const off = () => [...range(0, lo), ...range(hi + 1, a.length)];
      const ptr = (m?: number) => ({ ...(lo < a.length ? { lo } : {}), ...(hi >= 0 ? { hi } : {}), ...(m === undefined ? {} : { mid: m }) });
      rec(0, `要找 ${t}。先決定範圍：整個陣列。陣列一定要先排好。`, { ptr: ptr(), vars: { target: t, lo, hi } });
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        rec(2, `看中間：(${lo} + ${hi}) / 2 = ${mid}，a[${mid}] 是 ${a[mid]}。`, { ptr: ptr(mid), hot: [mid], off: off(), vars: { target: t, lo, hi, mid } });
        if (a[mid] === t) {
          rec(3, `就是它，回傳 ${mid}。`, { ptr: ptr(mid), done: [mid], off: off(), vars: { target: t, lo, hi, mid } });
          return steps;
        }
        const small = a[mid] < t;
        const old = a[mid];
        if (small) lo = mid + 1;
        else hi = mid - 1;
        rec(small ? 4 : 5, `${old} 太${small ? "小，左半邊" : "大，右半邊"}全部丟掉。`, { ptr: ptr(), off: off(), vars: { target: t, lo, hi } });
      }
      rec(7, "lo 超過 hi，沒有東西可看了，回傳 -1。", { off: range(0, a.length), vars: { target: t, lo, hi } });
      return steps;
    },
  },
  selection: {
    label: "選擇排序",
    sample: [6, 3, 8, 1],
    code: ["for (int i = 0; i < a.length - 1; i++) {", "    int min = i;", "    for (int j = i + 1; j < a.length; j++) {", "        if (a[j] < a[min]) min = j;", "    }", "    int temp = a[i];", "    a[i] = a[min];", "    a[min] = temp;", "}"],
    run(a) {
      const { steps, rec } = recorder(a);
      rec(null, "每一輪：找出剩下最小的，換到前面。");
      for (let i = 0; i < a.length - 1; i++) {
        let min = i;
        const done = range(0, i);
        rec(1, `第 ${i + 1} 輪：先當作 a[${i}] 最小。`, { ptr: { i, min }, hot: [i], done, vars: { i, min } });
        for (let j = i + 1; j < a.length; j++) {
          const less = a[j] < a[min];
          const note = `${a[j]} 比 ${a[min]} 小嗎？${less ? `是，min 改成 ${j}。` : "不是。"}`;
          if (less) min = j;
          rec(3, note, { ptr: { i, j, min }, hot: [j], done, vars: { i, j, min } });
        }
        const [x, y] = [a[i], a[min]];
        [a[i], a[min]] = [y, x];
        rec(7, min === i ? `最小的已經在位置 ${i}，不用動。前 ${i + 1} 個確定了。` : `交換 ${x} 和 ${y}。前 ${i + 1} 個確定了。`, { ptr: { i, min }, hot: [i, min], done: range(0, i + 1), vars: { i, min } });
      }
      rec(8, "剩最後一個，一定是最大的。排好了。", { done: range(0, a.length) });
      return steps;
    },
  },
  insertion: {
    label: "插入排序",
    sample: [6, 3, 8, 1],
    code: ["for (int i = 1; i < a.length; i++) {", "    int x = a[i];", "    int j = i - 1;", "    while (j >= 0 && a[j] > x) {", "        a[j + 1] = a[j];", "        j--;", "    }", "    a[j + 1] = x;", "}"],
    run(a) {
      const { steps, rec } = recorder(a);
      rec(null, "像整理手牌：每一輪拿下一張，插進左邊排好的牌裡。", { done: [0] });
      for (let i = 1; i < a.length; i++) {
        const x = a[i];
        let j = i - 1;
        rec(1, `第 ${i} 輪：拿起 ${x}。左邊已經排好。`, { ptr: { i }, hot: [i], done: range(0, i), vars: { i, x } });
        while (j >= 0 && a[j] > x) {
          a[j + 1] = a[j];
          rec(4, `${a[j]} 比 ${x} 大，往右移一格。`, { ptr: { j }, hot: [j + 1], done: range(0, i + 1), vars: { i, x, j } });
          j--;
        }
        a[j + 1] = x;
        rec(7, `把 ${x} 放進位置 ${j + 1}。左邊 ${i + 1} 個排好了，但位置之後還可能變。`, { hot: [j + 1], done: range(0, i + 1), vars: { i, x, j } });
      }
      rec(8, "全部插完，排好了。", { done: range(0, a.length) });
      return steps;
    },
  },
  "remove-forward": {
    label: "從前面刪（會漏）",
    sample: [300, 0, 0, 200],
    code: ["for (int i = 0; i < list.size(); i++) {", "    if (list.get(i) == 0) {", "        list.remove(i);", "    }", "}"],
    run(a) {
      const { steps, rec } = recorder(a);
      rec(null, "目標：把 0 全部刪掉。先猜，最後會剩什麼？");
      for (let i = 0; i < a.length; i++) {
        const zero = a[i] === 0;
        rec(1, `位置 ${i} 是 ${a[i]}，${zero ? "要刪。" : "留著。"}`, { ptr: { i }, hot: [i], vars: { i, "size()": a.length } });
        if (zero) {
          a.splice(i, 1);
          rec(2, i < a.length ? `刪掉後，後面的往前補：現在位置 ${i} 是 ${a[i]}。接著 i 會加 1，它就被跳過了！` : "刪掉了最後一個。", { ptr: i < a.length ? { i } : {}, hot: i < a.length ? [i] : [], vars: { i, "size()": a.length } });
        }
      }
      rec(4, a.includes(0) ? "結束。還有 0 沒刪到。" : "結束。這次剛好沒有漏；兩個 0 連在一起時就會漏。", { hot: a.flatMap((v, k) => (v === 0 ? [k] : [])), vars: { "size()": a.length } });
      return steps;
    },
  },
  "remove-backward": {
    label: "從後面刪（正確）",
    sample: [300, 0, 0, 200],
    code: ["for (int i = list.size() - 1; i >= 0; i--) {", "    if (list.get(i) == 0) {", "        list.remove(i);", "    }", "}"],
    run(a) {
      const { steps, rec } = recorder(a);
      rec(null, "同樣的清單，這次從最後面開始。");
      for (let i = a.length - 1; i >= 0; i--) {
        const zero = a[i] === 0;
        rec(1, `位置 ${i} 是 ${a[i]}，${zero ? "要刪。" : "留著。"}`, { ptr: { i }, hot: [i], off: range(i + 1, a.length), vars: { i, "size()": a.length } });
        if (zero) {
          a.splice(i, 1);
          rec(2, "刪掉後，只有右邊的會移動，右邊都看過了，所以不會漏。", { off: range(i, a.length), vars: { i, "size()": a.length } });
        }
      }
      rec(4, "結束，0 全部刪掉了。", { done: range(0, a.length), vars: { "size()": a.length } });
      return steps;
    },
  },
};

/** "6, 3, 8" → [6, 3, 8]; null when it is not 1–8 whole numbers. */
export function parseNumbers(text: string): number[] | null {
  const parts = text.split(/[,，\s]+/).filter(Boolean);
  if (!parts.length || parts.length > 8 || parts.some((p) => !/^-?\d{1,4}$/.test(p))) return null;
  return parts.map(Number);
}

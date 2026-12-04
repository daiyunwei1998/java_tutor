import { Tracer, type Trace } from "@/lib/trace";

/*
 * Code ↔ memory traces for Sprint 3 (Recursion). The code is the textbook's own (Runestone CSJava Unit 11).
 * Each builder below runs the same recursion as the Java, so frames and values follow the real call order.
 */

// ---------- factorial: down to the base case, then back up ----------
const factorial = (() => {
  const t = new Tracer(`
public static int factorial(int n)
{
    if (n == 0)
        return 1;
    else
        return n * factorial(n-1);
}

// main:
System.out.println(factorial(3));
`);
  t.call("main");
  t.step(0, "Watch the **frames** on the left. Every call to `factorial` gets its own frame with its own `n`.");
  const run = (n: number): number => {
    t.call(`factorial(${n})`, { n });
    t.step(
      3,
      `A new frame with \`n = ${n}\`. Is \`n == 0\`? **${n === 0 ? "Yes" : "No"}**.`,
      n === 3 ? { ask: { q: "How many factorial frames will exist at the deepest point?", options: ["1", "3", "4"], answer: 2, explain: "n = 3, 2, 1 and 0: four frames." } } : {},
    );
    if (n === 0) {
      t.step(4, "**Base case**: return 1 without another call. This is where the calls stop.");
      t.ret();
      return 1;
    }
    t.step(
      6,
      `\`${n} * factorial(${n - 1})\`: the multiplication **cannot happen yet**. This frame waits.`,
      n === 1 ? { ask: { q: "The next call is factorial(0). What does it do?", options: ["Calls factorial(-1)", "Returns 1", "Returns 0"], answer: 1, explain: "n == 0 is the base case, and it returns 1." } } : {},
    );
    const r = run(n - 1);
    t.set("↩ returned", r).step(6, `Back in \`factorial(${n})\`. The call returned ${r}, so now it computes \`${n} * ${r} = ${n * r}\` and returns.`);
    t.ret();
    return n * r;
  };
  const result = run(3);
  t.print(String(result)).step(10, `All factorial frames are gone. Prints \`${result}\`.`);
  return t.build();
})();

// ---------- work before AND after the recursive call ----------
const digits = (() => {
  const t = new Tracer(`
public static void mystery (int x) {
   System.out.print(x % 10);

   if ((x / 10) != 0) {
      mystery(x / 10);
   }
   System.out.print(x % 10);
}

// main:
mystery(1234);
`);
  let printed = "";
  const print = (d: number) => {
    // System.out.print stays on one line, so replace the single output line instead of adding one.
    printed += d;
    t.replaceOut(printed);
  };
  t.call("main");
  t.step(0, "This method prints **twice**: once before the recursive call and once after it. Predict the whole output, then check.");
  const run = (x: number) => {
    t.call(`mystery(${x})`, { x });
    print(x % 10);
    t.step(2, `Prints \`${x} % 10 = ${x % 10}\` **on the way down**.`);
    if (Math.floor(x / 10) !== 0) {
      t.step(
        5,
        `\`${x} / 10 = ${Math.floor(x / 10)}\`, so call \`mystery(${Math.floor(x / 10)})\`. This frame pauses here and still has a line left to run.`,
        x === 1234 ? { ask: { q: "When does the second print of mystery(1234) run?", options: ["Right now", "After all the smaller calls have finished"], answer: 1, explain: "Line 5 must finish first, and it does not finish until every deeper call has returned." } } : {},
      );
      run(Math.floor(x / 10));
    } else {
      t.step(4, "`x / 10` is 0, so there is no recursive call. **This is the base case**: it is hidden in the `if` condition.", {
        ask: { q: "So far the output is 4321. What gets printed next?", options: ["1", "4"], answer: 0, explain: "The newest frame (x = 1) finishes first. It prints its own x % 10, which is 1." },
      });
    }
    print(x % 10);
    t.step(7, `\`mystery(${x})\` prints \`${x % 10}\` again, **on the way back up**, then returns.`);
    t.ret();
  };
  run(1234);
  t.step(11, "Final output: `43211234`. Lines before the call run in call order; lines after it run in reverse order.");
  return t.build();
})();

// ---------- String traversal ----------
const strMethod = (() => {
  const t = new Tracer(`
public static int strMethod(String str)
{
   if (str.length() == 1) return 0;
   else
   {
      if (str.substring(0,1).equals("e")) return 1 +
                           strMethod(str.substring(1));
      else return strMethod(str.substring(1));
   }
}

// main:
System.out.println(strMethod("every"));
`);
  t.call("main");
  t.step(0, "Recursion over a String. Ask two things: **what gets smaller**, and **what does each frame add**?");
  const run = (s: string): number => {
    t.call(`strMethod("${s}")`, { str: `"${s}"` });
    if (s.length === 1) {
      t.step(3, `\`str\` has length 1: base case, return 0. The last character \`${s}\` is **never checked**.`, {
        ask: { q: "If the string were just \"e\", what would strMethod return?", options: ["1", "0"], answer: 1, explain: "Length 1 returns 0 before the letter is ever compared." },
      });
      t.ret();
      return 0;
    }
    const hit = s[0] === "e";
    t.step(
      hit ? 6 : 8,
      hit ? `First letter is \`e\`: remember a **1 +**, then call with \`"${s.slice(1)}"\`.` : `First letter is \`${s[0]}\`, not \`e\`: add nothing, just call with \`"${s.slice(1)}"\`.`,
      s === "every" ? { ask: { q: "What does str.substring(1) give for \"every\"?", options: ['"e"', '"very"', '"ever"'], answer: 1, explain: "substring(1) is everything from index 1 to the end." } } : {},
    );
    const r = run(s.slice(1));
    const out = hit ? 1 + r : r;
    t.set("↩ returned", r).step(hit ? 6 : 8, `\`strMethod("${s}")\` got ${r} back and returns **${hit ? `1 + ${r} = ${out}` : out}**.`);
    t.ret();
    return out;
  };
  const result = run("every");
  t.print(String(result)).step(13, `Prints \`${result}\`: the number of \`e\`s, not counting the last character.`);
  return t.build();
})();

// ---------- recursive binary search ----------
const SEARCH = (target: number) => `
public static int recursiveBinarySearch(
        int[] array, int target, int start, int end)
{
    int middle = (start + end)/2;
    // base case: check middle element
    if (target == array[middle]) {
        return middle;
    }
    // base case: check if we've run out of elements
    if(end < start){
        return -1; // not found
    }
    // recursive call: search start to middle
    if (target < array[middle]){
        return recursiveBinarySearch(
            array, target, start, middle - 1);
    }
    // recursive call: search middle to end
    if (target > array[middle]){
        return recursiveBinarySearch(
            array, target, middle + 1, end);
    }
    return -1;
}

// main:
int[] array = { 3, 7, 12, 19, 22, 25, 29, 30 };
int foundIndex = recursiveBinarySearch(
        array,${target},0,array.length);
`;

function search(target: number): Trace {
  const data = [3, 7, 12, 19, 22, 25, 29, 30];
  const t = new Tracer(SEARCH(target));
  t.call("main");
  const arr = t.newArray("int[]", data);
  t.set("array", arr).step(27, `The array is **sorted**. We search for ${target}. Note the last argument of the call below: \`array.length\` is ${data.length}.`);
  let failed = false;
  const run = (start: number, end: number): number => {
    t.call(`search(${start}, ${end})`, { start, end });
    const middle = Math.floor((start + end) / 2); // never negative here
    t.set("middle", middle);
    if (middle >= data.length) {
      failed = true;
      t.step(6, `\`middle\` is ${middle}, but the last index is ${data.length - 1}.`, { error: `ArrayIndexOutOfBoundsException: Index ${middle} out of bounds for length ${data.length}` });
      return -1;
    }
    t.step(
      4,
      `\`middle = (${start} + ${end}) / 2 = ${middle}\`, and \`array[${middle}]\` is ${data[middle]}.`,
      { ask: { q: `target is ${target}, array[${middle}] is ${data[middle]}. What happens?`, options: ["Found it", "Search the left half", "Search the right half"], answer: target === data[middle] ? 0 : target < data[middle] ? 1 : 2, explain: "Compare target with the middle element; the array is sorted, so one half can be thrown away." } },
    );
    if (target === data[middle]) {
      t.step(7, `Found: return index ${middle}. Every waiting frame passes this same value straight back.`);
      t.ret();
      return middle;
    }
    const left = target < data[middle];
    const [s, e] = left ? [start, middle - 1] : [middle + 1, end];
    t.step(left ? 15 : 20, `Call again with \`start = ${s}\`, \`end = ${e}\`. \`array\` and \`target\` are the same in every call (the array is **not copied**), so each frame here shows only what changes.`);
    const r = run(s, e);
    if (failed) return -1;
    t.ret();
    return r;
  };
  const found = run(0, data.length);
  if (!failed) t.set("foundIndex", found).step(28, `\`foundIndex\` is ${found}. Only a few elements were checked, not all eight.`);
  return t.build();
}

// ---------- merge sort: the splitting ----------
const mergeSplit = (() => {
  const t = new Tracer(`
public static void mergeSort(int[] elements)
{
   int n = elements.length;
   int[] temp = new int[n];
   mergeSortHelper(elements, 0, n - 1, temp);
}

private static void mergeSortHelper(int[] elements,
        int from, int to, int[] temp)
{
    if (from < to)
    {
       int middle = (from + to) / 2;
       mergeSortHelper(elements, from, middle, temp);
       mergeSortHelper(elements, middle + 1, to, temp);
       merge(elements, from, middle, to, temp);
    }
}
`);
  const data = [86, 3, 43, 5];
  const arr = t.newArray("int[]", data);
  t.call("main", { arr1: arr });
  t.step(0, "`mergeSort(arr1)` is about to run. `merge` is shown as one step here; you read its code in the next trace.");
  t.call("mergeSort", { elements: arr, n: 4 });
  const temp = t.newArray("int[]", [0, 0, 0, 0]);
  t.set("temp", temp).step(4, "One extra array, `temp`, is made once and shared by every call.");
  const run = (from: number, to: number) => {
    t.call(`helper(${from}, ${to})`, { from, to });
    if (!(from < to)) {
      t.step(11, `\`from < to\` is false: one element is already sorted. **Base case**: do nothing and return.`);
      t.ret();
      return;
    }
    const middle = Math.floor((from + to) / 2);
    t.set("middle", middle).step(13, `Indexes ${from}..${to} split into ${from}..${middle} and ${middle + 1}..${to}.`);
    t.step(
      14,
      `First sort the **left** half, indexes ${from}..${middle}.`,
      from === 0 && to === 3 ? { ask: { q: "Which merge happens first?", options: ["The final merge of all 4", "Merging 86 and 3", "Merging 43 and 5"], answer: 1, explain: "Line 14 must finish completely (including its own merge) before line 15 even starts." } } : {},
    );
    run(from, middle);
    t.step(15, `Left half is done. Now sort the **right** half, indexes ${middle + 1}..${to}.`);
    run(middle + 1, to);
    const part = data.slice(from, to + 1).sort((a, b) => a - b);
    part.forEach((v, k) => {
      data[from + k] = v;
      t.setItem(arr, from + k, v).setItem(temp, from + k, v);
    });
    t.step(16, `\`merge\` combines the two sorted halves of ${from}..${to}: now \`${part.join(", ")}\`.`);
    t.ret();
  };
  run(0, 3);
  t.ret().step(5, "Sorted: `3, 5, 43, 86`. All the splitting happened first; sorting happened while returning.");
  return t.build();
})();

// ---------- merge sort: the merge method ----------
const mergeStep = (() => {
  const t = new Tracer(`
private static void merge(int[] elements, int from,
                          int mid, int to, int[] temp)
{
   int i = from;
   int j = mid + 1;
   int k = from;

   while (i <= mid && j <= to)
   {
      if (elements[i] < elements[j])
      {
         temp[k] = elements[i];
         i++;
      }
      else
      {
         temp[k] = elements[j];
         j++;
      }
      k++;
   }

   while (i <= mid)
   {
      temp[k] = elements[i];
      i++;
      k++;
   }

   while (j <= to)
   {
      temp[k] = elements[j];
      j++;
      k++;
   }

   for (k = from; k <= to; k++)
   {
      elements[k] = temp[k];
   }
}
`);
  // The last merge for {86, 3, 43, 5}: both halves are already sorted.
  const el = [3, 86, 5, 43];
  const [from, mid, to] = [0, 1, 3];
  const arr = t.newArray("int[]", el);
  const temp = t.newArray("int[]", [0, 0, 0, 0]);
  t.call("merge", { elements: arr, temp, from, mid, to });
  t.step(0, "The **last** merge. Left half `3, 86` and right half `5, 43` are each sorted already. (`temp` is drawn empty to keep it readable.)");
  let i = from;
  let j = mid + 1;
  let k = from;
  t.set("i", i).set("j", j).set("k", k).step(6, "`i` reads the left half, `j` reads the right half, `k` is where to write in `temp`.");
  while (i <= mid && j <= to) {
    const takeLeft = el[i] < el[j];
    const v = takeLeft ? el[i] : el[j];
    const q = { q: `elements[i] is ${el[i]}, elements[j] is ${el[j]}. Which goes into temp[${k}]?`, options: [String(el[i]), String(el[j])], answer: takeLeft ? 0 : 1, explain: "The smaller of the two front values goes next." };
    t.step(10, `Compare ${el[i]} and ${el[j]}.`, { ask: q });
    t.setItem(temp, k, v);
    if (takeLeft) i++;
    else j++;
    k++;
    t.set("i", i).set("j", j).set("k", k).step(takeLeft ? 12 : 17, `Copy ${v} from the ${takeLeft ? "left" : "right"} half and move that index.`);
  }
  while (i <= mid) {
    const v = el[i];
    t.setItem(temp, k, v);
    i++;
    k++;
    t.set("i", i).set("k", k).step(25, `The right half is used up, so copy what is left on the left side: ${v}.`);
  }
  while (j <= to) {
    const v = el[j];
    t.setItem(temp, k, v);
    j++;
    k++;
    t.set("j", j).set("k", k).step(32, `Copy what is left on the right side: ${v}.`);
  }
  [3, 5, 43, 86].forEach((v, n) => t.setItem(arr, n, v));
  t.set("k", 4).step(39, "The `for` loop copies `temp` back into `elements`. Done.");
  return t.build();
})();

export const sprint3Traces = {
  factorial,
  digits,
  strMethod,
  searchFound: search(25),
  searchMissing: search(31),
  mergeSplit,
  mergeStep,
};

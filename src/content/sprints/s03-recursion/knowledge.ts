import type { KnowledgeTopic } from "../../types";
import { sprint3Traces as T } from "./traces";

/*
 * Review lessons for CSJava Unit 11. Code and "Check" questions come from the textbook
 * (Runestone CSJava, adapted from CSAwesome); no new exercises are introduced.
 */
export const knowledge: KnowledgeTopic[] = [
  {
    id: "base-case-and-stack",
    title: "Base case and the call stack",
    summary: "A method that calls itself, where it stops, and what happens to the calls that are waiting.",
    minutes: 8,
    sections: [
      {
        type: "markdown",
        md: `**Recursion** is when a method calls itself. Read this one from the textbook. What stops it?

\`\`\`java
public static void neverEnd()
{
  System.out.println("This is the method that never ends!");
  neverEnd();
}
\`\`\`

Nothing does, until Java runs out of room for frames and throws \`StackOverflowError\`. A useful recursive method needs:

1. a **base case**: a way to answer without calling itself, and
2. a **recursive call** that moves **closer** to that base case.`,
      },
      { type: "trace", trace: T.factorial, caption: "factorial(3): calls go down, values come back up" },
      {
        type: "check",
        question: "What is the value of n when this method reaches its base case? (textbook)",
        code: `public static int product(int n)
{
   if(n == 1)
      return 1;
   else
      return n * product(n - 2);
}`,
        options: ["0", "1", "2"],
        answer: 1,
        explain: "It stops at n == 1. Now think: what happens with product(4)? It goes 4, 2, 0, -2 … and never reaches 1.",
      },
      {
        type: "callout",
        tone: "info",
        md: "**Reading checklist:** (1) Where is the base case? (2) Where is the recursive call? (3) What gets smaller each time?",
      },
    ],
  },
  {
    id: "tracing",
    title: "Tracing: before the call and after the call",
    summary: "Work written before the recursive call runs on the way down. Work after it runs on the way back.",
    minutes: 10,
    sections: [
      { type: "trace", trace: T.digits, caption: "mystery(1234): predict the output first" },
      {
        type: "markdown",
        md: `## Recursion over a String

Here the thing that gets smaller is the String itself.`,
      },
      { type: "trace", trace: T.strMethod, caption: "strMethod(\"every\")" },
      {
        type: "markdown",
        md: `## Tracing on paper

Write one line per call until the base case, then fill in the values from the **bottom up**:

\`\`\`
factorial(3) returns 3 * factorial(2) = 3 * 2 = 6
factorial(2) returns 2 * factorial(1) = 2 * 1 = 2
factorial(1) returns 1 * factorial(0) = 1 * 1 = 1
factorial(0) returns 1
\`\`\``,
      },
      {
        type: "check",
        question: "What does mystery(4, 3) return? (textbook)",
        code: `public static int mystery(int n, int a)
{
  if (n == 1) return a;
  return a * mystery(n-1,a);
}`,
        options: ["12", "81", "64", "27"],
        answer: 1,
        explain: "3 * 3 * 3 * 3: n counts the calls, a is what gets multiplied.",
      },
    ],
  },
  {
    id: "binary-search",
    title: "Reading recursive binary search",
    summary: "Each call looks at one middle element and throws away half. Then find the input that breaks it.",
    minutes: 6,
    sections: [
      {
        type: "markdown",
        md: "Binary search works only on **sorted** data. As you step, watch `start` and `end`: they are what gets smaller.",
      },
      { type: "trace", trace: T.searchFound, caption: "Searching for 25" },
      {
        type: "markdown",
        md: `## Now search for 31

31 is bigger than everything in the array. Before you step through it, guess: does it return \`-1\`?`,
      },
      { type: "trace", trace: T.searchMissing, caption: "Searching for 31: read carefully" },
      {
        type: "callout",
        tone: "warn",
        md: "It crashes. `main` passes `array.length` as `end`, but the last index is `array.length - 1`. Also, `array[middle]` is read **before** the `end < start` check. Say out loud what you would change, and why.",
      },
    ],
  },
  {
    id: "merge-sort",
    title: "Reading merge sort",
    summary: "First the idea, then the code, then what it costs in time and cache locality.",
    minutes: 12,
    sections: [
      {
        type: "markdown",
        md: "**Idea first.** Predict each step before you press Next.",
      },
      { type: "merge-idea" },
      {
        type: "markdown",
        md: `## Now the code

To recognize merge sort, look for \`mergeSort\`, \`mergeSortHelper\` (the **recursive** one) and \`merge\` (loops only).

\`{86, 3, 43, 5}\` → split into \`{86, 3}\` \`{43, 5}\` → into single elements → merge to \`{3, 86}\` \`{5, 43}\` → merge to \`{3, 5, 43, 86}\``,
      },
      { type: "trace", trace: T.mergeSplit, caption: "The recursive part: which call runs when" },
      { type: "trace", trace: T.mergeStep, caption: "The merge method: the last merge" },
      {
        type: "markdown",
        md: "## What does it cost?\n\nFirst time, then memory: follow each number as it moves between `elements` and `temp`, and watch what the cache has to load.",
      },
      { type: "merge-time" },
      { type: "merge-ram" },
      {
        type: "check",
        question: "Under what condition will a merge sort execute faster? (textbook)",
        options: ["Data already ascending", "Data already descending", "It takes about the same time either way"],
        answer: 2,
        explain: "It always splits all the way down and merges all the way back.",
      },
      {
        type: "markdown",
        md: `## Next: the textbook's code practice

You can now read recursive code. Open [CSJava Unit 11](https://runestone.academy/ns/books/published/csjava/Unit11-Recursion/toctree.html) and do **11.6 Code Practice for Recursion**. Before typing, say your base case and your recursive call.`,
      },
    ],
  },
];

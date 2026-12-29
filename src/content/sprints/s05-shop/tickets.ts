import type { FillCell, LessonBlock, SourceFile, Ticket } from "../../types";
import { SLIDES } from "./slides.ts";

/**
 * Unit 1–10 review: ten problems, each built on a textbook Coding Practice exercise and widened until it uses the
 * whole topic (every ArrayList method, every kind of 2D loop…). Plain data, no stories. Student text is Traditional
 * Chinese; code, identifiers and test output are English.
 *
 * What covers what is listed in coverage.ts and checked by tools/verify-coverage.mjs. Run tools/gen-twists.mjs after
 * changing a "change one line" question or a solution.
 */
const r = String.raw;
const md = (text: string): LessonBlock => ({ type: "markdown", md: text });
const step = (title: string, focus: "read" | "code"): LessonBlock => ({ type: "step", title, focus });
const viz = (vizIndex: number): LessonBlock => ({ type: "viz-link", vizIndex, label: "看動畫" });
/** Options are written with the right one anywhere; this spreads the right answers over the positions. */
const turn = (id: string, options: string[], answer: number) => {
  const by = [...id].reduce((n, ch) => n + ch.charCodeAt(0), 0) % options.length;
  return { options: options.map((_, i) => options[(i + by) % options.length]), answer: (answer - by + options.length) % options.length };
};
const pick = (id: string, question: string, options: string[], answer: number, explain: string, code?: string, marks?: number[]): LessonBlock =>
  ({ type: "predict", id, question, ...turn(id, options, answer), explain, code, marks });
/** Change one line of the reference solution; checked by tools/verify-content.mjs. */
const twist = (id: string, where: string, change: [file: string, from: string, to: string, ...also: string[]], run: string, expect: string, options: string[], answer: number, explain: string): LessonBlock =>
  ({ type: "predict", id, question: where.endsWith("，") ? `${where}會怎樣？` : `${where}改成這樣，會怎樣？`, ...turn(id, options, answer), explain, twist: { file: change[0], from: change[1], to: change[2], also: change.slice(3), run, expect } });
/** ⟦Marked⟧ parts of `code`, asked about one by one. */
const anatomy = (id: string, title: string, code: string, parts: [q: string, options: string[], answer: number, explain: string][]): LessonBlock =>
  ({ type: "anatomy", id, title, code, parts: parts.map(([q, options, answer, explain], k) => ({ q, ...turn(id + "x".repeat(k), options, answer), explain })) });
const cloze = (id: string, title: string, file: string, code: string, blanks: [ask: string, ...a: string[]][], explain: string): LessonBlock =>
  ({ type: "cloze", id, title, file, code: code.replace(/^\n/, ""), blanks: blanks.map(([ask, ...a]) => ({ ask, a })), explain });
const choose = (a: string, opts: string[]): FillCell => ({ a, opts });
const file = (path: string, content: string, readOnly = false): SourceFile => ({ path, content: content.replace(/^\n/, ""), ...(readOnly ? { readOnly } : {}) });
const table = (id: string, title: string, head: string[], rows: (string | FillCell)[][], explain?: string, code?: string, marks?: number[]): LessonBlock =>
  ({ type: "fill-table", id, title, head, rows, explain, code, marks });

const TYPES = ["int", "double", "String", "boolean", "不能編譯"];
const TWIST_INTRO = "**先猜，再選，說得出為什麼才算會。** 選完按 **▶ 執行**，看兩邊的結果。\n\n變數上面的小字是**跑到那一行時的值**；其他地方，滑過去就會顯示。";
const CLOZE_INTRO = "先按動畫看一遍，再填空。每一格右邊有一個問題，**回答那個問題，就是要填的 code**。按 Enter 檢查。";

type Spec = Pick<Ticket, "title" | "briefing" | "blocks"> & {
  goal: string; techniques: string[]; files: SourceFile[]; labels: Record<string, string>; hints: string[]; visualizations?: Ticket["visualizations"];
};
const problem = (n: number, s: Spec): Ticket => ({
  id: `CP-${n}`, slug: `practice-${n}`, title: s.title, xp: 0, briefing: s.briefing, objectives: [],
  learningGoal: { level: "hard", goal: s.goal, techniques: s.techniques },
  blocks: s.blocks, visualizations: s.visualizations ?? [],
  task: { instructions: s.briefing, files: s.files, mainClass: "Main", testClass: "PracticeTest", testLabels: s.labels, hints: s.hints, solution: `CP-${n}` },
});

// ---------- 1: primitive types, division, casting ----------
const p1 = problem(1, {
  title: "型別與 casting",
  briefing: "int、long、double 差在哪裡，什麼時候要轉。",
  goal: "Choose the right primitive type and cast at the right moment.",
  techniques: ["int vs long vs double", "integer division and %", "casting order", "overflow"],
  files: [
    file("Types.java", r`
public class Types {

    /** 有 money 元，一個 price 元，最多買幾個「完整的」？ */
    public static int howMany(double money, double price) {
        return 0;
    }

    /** 三個整數的平均，要有小數。 */
    public static double average(int a, int b, int c) {
        return 0;
    }

    /** 秒數換成「幾小時幾分」，剩下的秒不管。7500 → "2 h 5 m" */
    public static String time(int seconds) {
        return "";
    }

    /** 四捨五入成整數。x 不會是負的。不要用 Math.round。 */
    public static int round(double x) {
        return 0;
    }

    /** years 年有幾秒（一年 365 天）？100 年會超過 21 億。 */
    public static long secondsIn(int years) {
        return 0;
    }

    /** low 到 high 的亂數整數，兩邊都有可能。randomFrom(1, 6) 是骰子。 */
    public static int randomFrom(int low, int high) {
        return -1;
    }
}
`),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        System.out.println(Types.howMany(4.50, 0.75));
        System.out.println(Types.average(90, 85, 84));
        System.out.println(Types.time(7500));
        System.out.println(Types.round(2.7));
        System.out.println(Types.secondsIn(100));
    }
}
`),
    file("PracticeTest.java", r`
import tutor.Check;

public class PracticeTest {
    static void testHowMany() {
        Check.equal(6, Types.howMany(4.50, 0.75), "howMany(4.50, 0.75)");
        Check.equal(3, Types.howMany(10, 3), "howMany(10, 3)");
    }
    static void testAverage() {
        Check.equal(86.333, Types.average(90, 85, 84), 0.01, "average(90, 85, 84)");
    }
    static void testTime() {
        Check.equal("2 h 5 m", Types.time(7500), "time(7500)");
        Check.equal("0 h 59 m", Types.time(3599), "time(3599)");
    }
    static void testRound() {
        Check.equal(3, Types.round(2.5), "round(2.5)");
        Check.equal(2, Types.round(2.4), "round(2.4)");
    }
    static void testSeconds() {
        Check.isTrue(Types.secondsIn(1) == 31536000L, "secondsIn(1) should be 31536000 but was " + Types.secondsIn(1));
        Check.isTrue(Types.secondsIn(100) == 3153600000L, "secondsIn(100) should be 3153600000 but was " + Types.secondsIn(100));
    }
    static void testRandom() {
        boolean[] seen = new boolean[7];
        for (int i = 0; i < 5000; i++) { int x = Types.randomFrom(3, 6);
        Check.isTrue(x >= 3 && x <= 6, "randomFrom(3, 6) gave " + x); seen[x] = true; } Check.isTrue(seen[3] && seen[4] && seen[5] && seen[6], "3, 4, 5 and 6 must all be possible");
    }
}
`, true),
  ],
  labels: { testHowMany: "howMany：不能買半個", testAverage: "average：有小數", testTime: "time：/ 和 %", testRound: "round：四捨五入", testSeconds: "secondsIn：超過 int 的範圍", testRandom: "randomFrom：兩邊都要有" },
  hints: ["`int` 除以 `int` 會直接丟掉小數。只要有一邊是 `double` 就不會。", "`%` 是剩下的。秒數先除以 3600 得到小時，剩下的再換成分。", "secondsIn：先看整個算式「過程中」是什麼型別，不是只看回傳型別。", "randomFrom：`Math.random()` 是 0 到不到 1。乘以「有幾個數字」，轉成 int，再加上開頭。"],
  blocks: [
    step("型別和範圍", "read"),
    md("**primitive type** 直接存一個值，不是物件，所以沒有方法，也不能是 `null`。數字不用背，要記得：**誰比較大、誰有小數。**"),
    table("q1-range", "每一種放什麼？放得下多大？", ["型別", "放什麼", "範圍"],
      ([["int", "整數", "大約正負 21 億"], ["long", "整數", "大約正負 900 京（19 位數）"], ["double", "小數", "非常大，但只準大約 15 位"], ["boolean", "true 或 false", "只有 2 種"], ["char", "一個字元", "一個字"], ["byte", "整數", "-128 到 127"]] as [string, string, string][]).map(([t, w, g]) => ["`" + t + "`", choose(w, ["整數", "小數", "true 或 false", "一個字元"]), choose(g, ["-128 到 127", "大約正負 21 億", "大約正負 900 京（19 位數）", "非常大，但只準大約 15 位", "只有 2 種", "一個字"])]),
      "`int` 和 `long` 都是整數，差在**放得下多大**：`int` 用 32 bits，`long` 用 64 bits。平常用 `int`；會超過 21 億（世界人口、很多年的秒數）才用 `long`。`String` 不在這張表，因為它是**物件**。"),
    table("q1-which", "該用哪一種？", ["要存什麼", "型別"],
      ([["班上有幾個人", "int"], ["全世界有幾個人（80 億）", "long"], ["一加侖油多少錢", "double"], ["今天有沒有下雨", "boolean"]]).map(([w, t]) => [w, choose(t, ["int", "long", "double", "boolean"])])),
    pick("q1-max", "印出什麼？", ["2147483648", "-2147483648", "程式壞掉", "不能編譯"], 1, "`int` 滿了會**繞回最小的負數**，叫做 overflow。沒有錯誤訊息，所以很難發現。", "int x = Integer.MAX_VALUE;   // 2147483647\nx = x + 1;\nSystem.out.println(x);", [2]),
    pick("q1-put", "哪一行不能編譯？", ["第 2 行", "第 3 行", "第 4 行"], 1, "小杯子倒進大杯子，自動就可以（`int` → `long`）。大的倒進小的可能裝不下，Java 要你自己寫 `(int)`，表示你知道有風險。", "int a = 5;\nlong b = a;\nint c = b;\nint d = (int) b;"),
    step("先寫", "code"),
    md("寫 `Types.java` 的六個方法。寫完一個就按 **✓ Run tests**。\n\n每一行先問自己：**這個算式現在是什麼型別？**"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("q1-long", "`secondsIn` ", ["Types.java", "return (long) years * 365", "return years * 365"], "System.out.println(Types.secondsIn(100));", "-1141367296",
      ["一樣", "變成負數", "不能編譯"], 1, "回傳型別是 `long` 也沒用：右邊全部是 `int`，**算的時候就已經 overflow**，算完才變成 `long`。第一個就要先轉。"),
    twist("q1-long-int", "`secondsIn` 的回傳型別", ["Types.java", "public static long secondsIn", "public static int secondsIn"], "System.out.println(Types.secondsIn(1));", "compile",
      ["一樣", "變成負數", "不能編譯"], 2, "算出來是 `long`，要交回 `int`，裝不下。就算這次的數字很小，Java 只看型別。"),
    twist("q1-late", "`howMany` ", ["Types.java", "return (int) (money / price);", "return (int) money / (int) price;"], "System.out.println(Types.howMany(4.50, 0.75));", "ArithmeticException",
      ["一樣是 6", "變成 4", "ArithmeticException"], 2, "太早轉：4.50 變 4，0.75 變 0。整數除以 0 會壞掉。**先算完，最後才轉。**"),
    twist("q1-paren", "`howMany` ", ["Types.java", "return (int) (money / price);", "return (int) money / price;"], "System.out.println(Types.howMany(4.50, 0.75));", "compile",
      ["一樣是 6", "變成 5", "不能編譯"], 2, "`(int)` 只轉了緊跟著它的 `money`。`int` 除以 `double` 還是 `double`，不能當成 `int` 回傳。"),
    twist("q1-random", "`randomFrom` ", ["Types.java", "return (int) (Math.random() * (high - low + 1)) + low;", "return (int) Math.random() * (high - low + 1) + low;"], "System.out.println(Types.randomFrom(5, 1000));", "5",
      ["一樣是亂數", "每次都是 low", "不能編譯"], 1, "`(int)` 先轉了 `Math.random()`，0 點多變成 0，乘什麼都是 0。執行幾次都是 5。"),
    twist("q1-three", "`average` ", ["Types.java", "return (a + b + c) / 3.0;", "return (a + b + c) / 3;"], "System.out.println(Types.average(90, 85, 84));", "86.0",
      ["86.33…", "86.0", "不能編譯"], 1, "`int` 除以 `int` 先得到 86，回傳時才變成 86.0。能編譯，但答案錯。"),
    step("看 code：型別", "read"),
    table("q1-types", "每一個是什麼型別？", ["code", "型別"],
      ([["miles / mpg", "int"], ["(double) miles / mpg", "double"], ["(double) (miles / mpg)", "double"], ["miles / mpg * gas", "double"], ["(int) (miles * gas)", "int"], ["miles + \"\"", "String"], ["miles % 2 == 0", "boolean"], ["int x = miles * gas;", "不能編譯"]]).map(([c, a]) => ["`" + c + "`", choose(a, TYPES)]),
      "看**兩邊**：都是 `int` 就是 `int`；有一個 `double` 就是 `double`；有一個 String，`+` 就是接起來。第 2 和第 3 個型別一樣，**值不一樣**：第 3 個小數已經丟了。", "int miles = 300, mpg = 36;\ndouble gas = 2.5;"),
    pick("q1-inc", "跑完之後，a 和 b 是多少？", ["a 是 6，b 是 6", "a 是 6，b 是 5", "a 是 5，b 是 6"], 1, "`a++` 是「先拿來用，再加 1」，所以 `b` 拿到舊的 5。`++a` 才是先加再用。單獨寫一行時兩個一樣。", "int a = 5;\nint b = a++;", [2]),
  ],
});

// ---------- 2: String ----------
const p2 = problem(2, {
  title: "String",
  briefing: "切、找、比、接，而且 String 從不改自己。",
  goal: "Take strings apart and compare them without template code.",
  techniques: ["substring and indexOf", "equals vs ==", "compareTo", "immutability"],
  files: [
    file("Words.java", r`
public class Words {

    /** 第一個字母大寫，其他小寫。"aLEX" → "Alex" */
    public static String fixName(String s) {
        return "";
    }

    /** 每一個 from 都換成 to。不要用 replace。to 裡面不會有 from。 */
    public static String replaceAll(String msg, String from, String to) {
        return "";
    }

    /** letter（一個字母）在 s 裡出現幾次？ */
    public static int count(String s, String letter) {
        return 0;
    }

    /** 照字母順序，哪一個在前面？一樣就回傳 a。 */
    public static String earlier(String a, String b) {
        return "";
    }
}
`),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        System.out.println(Words.fixName("aLEX"));
        System.out.println(Words.replaceAll("cat and cat", "cat", "dog"));
        System.out.println(Words.count("banana", "a"));
        System.out.println(Words.earlier("cat", "bird"));
    }
}
`),
    file("PracticeTest.java", r`
import tutor.Check;

public class PracticeTest {
    static void testFixName() {
        Check.equal("Alex", Words.fixName("aLEX"), "fixName(\"aLEX\")");
        Check.equal("A", Words.fixName("a"), "fixName(\"a\")");
    }
    static void testReplaceAll() {
        Check.equal("dog and dog", Words.replaceAll("cat and cat", "cat", "dog"), "replaceAll(\"cat and cat\", \"cat\", \"dog\")");
        Check.equal("good", Words.replaceAll("very very good", "very ", ""), "replaceAll(\"very very good\", \"very \", \"\")");
        Check.equal("hi", Words.replaceAll("hi", "x", "y"), "nothing to replace");
    }
    static void testCount() {
        Check.equal(3, Words.count("banana", new String("a")), "count(\"banana\", \"a\")");
        Check.equal(0, Words.count("", "a"), "count(\"\", \"a\")");
    }
    static void testEarlier() {
        Check.equal("bird", Words.earlier("cat", "bird"), "earlier(\"cat\", \"bird\")");
        Check.equal("car", Words.earlier("car", "cat"), "earlier(\"car\", \"cat\")");
    }
}
`, true),
  ],
  labels: { testFixName: "fixName", testReplaceAll: "replaceAll：全部都換", testCount: "count：最後一個字母也要算", testEarlier: "earlier：compareTo" },
  hints: ["`substring(a, b)` 拿位置 a 到 b **前一個**。`substring(a)` 拿到最後。", "`indexOf` 找不到會回傳 -1，這就是停下來的時候。", "一個字母也是 String：`s.substring(i, i + 1)`。比內容用 `equals`。", "`a.compareTo(b)`：a 在前面就是負數。"],
  blocks: [
    step("String 是什麼", "read"),
    md("`String` 是**物件**，不是 primitive，所以有方法可以叫。兩件事最重要：\n\n1. 位置從 **0** 開始，最後一個是 `length() - 1`。\n2. **String 從不改自己**。每個方法都是做一個新的還給你，不接住就沒了。"),
    table("q2-sig", "每個方法收什麼、還你什麼？", ["呼叫", "收什麼型別", "回傳型別", "意思"],
      ([["s.length()", "沒有", "int", "有幾個字"], ["s.substring(1, 3)", "int, int", "String", "位置 1、2"], ["s.substring(3)", "int", "String", "位置 3 到最後"], ["s.indexOf(\"l\")", "String", "int", "第一個在哪裡，沒有就 -1"], ["s.equals(\"hi\")", "String", "boolean", "內容一樣嗎"], ["s.compareTo(\"hi\")", "String", "int", "誰在前面：負、0、正"]]).map(([c, i, o, w]) => ["`" + c + "`", choose(i, ["沒有", "int", "int, int", "String"]), choose(o, ["int", "String", "boolean"]), choose(w, ["有幾個字", "位置 1、2", "位置 3 到最後", "第一個在哪裡，沒有就 -1", "內容一樣嗎", "誰在前面：負、0、正"])]),
      "兩個 `substring` 名字一樣、參數不同，就是 **overloading**。結束的位置**不包含**，所以 `(1, 3)` 是 2 個字。", "String s = \"hello\";   // h0 e1 l2 l3 o4"),
    table("q2-eq", "=、==、equals 各做什麼？", ["code", "在做什麼", "結果"],
      [
        ["`a == b`", choose("問：同一個物件嗎", ["問：同一個物件嗎", "問：內容一樣嗎", "把右邊存進左邊"]), choose("false", ["true", "false"])],
        ["`a.equals(b)`", choose("問：內容一樣嗎", ["問：同一個物件嗎", "問：內容一樣嗎", "把右邊存進左邊"]), choose("true", ["true", "false"])],
        ["`a = b;` 之後，`a == b`", choose("把右邊存進左邊", ["問：同一個物件嗎", "問：內容一樣嗎", "把右邊存進左邊"]), choose("true", ["true", "false"])],
      ], "`new` 了兩次就是兩個物件。`a = b` 之後，兩個變數指向同一個。比 String 的內容，**永遠用 `equals`**。", "String a = new String(\"L\");\nString b = new String(\"L\");", [1, 2]),
    step("先寫", "code"),
    md("寫 `Words.java` 的四個方法。\n\n`replaceAll` 先想：**知道要換幾次嗎？** 不知道，所以用 `while`。什麼時候停？"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("q2-immutable", "`fixName` ", ["Words.java", "return s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase();", "s.substring(0, 1).toUpperCase();\n        s.substring(1).toLowerCase();\n        return s;"], "System.out.println(Words.fixName(\"aLEX\"));", "aLEX",
      ["Alex", "aLEX", "不能編譯"], 1, "兩行都做出了新字串，但沒有人存起來，所以 `s` 還是原來的樣子。"),
    twist("q2-eq2", "`count` ", ["Words.java", "s.substring(i, i + 1).equals(letter)", "s.substring(i, i + 1) == letter"], "System.out.println(Words.count(\"banana\", \"a\"));", "0",
      ["3", "0", "不能編譯"], 1, "`substring` 每次都做一個新的物件，不會是 `letter` 那一個。內容一樣，`==` 還是 `false`。"),
    twist("q2-skip", "`replaceAll` 後半段", ["Words.java", "msg.substring(at + from.length())", "msg.substring(at + 1)"], "System.out.println(Words.replaceAll(\"a cat\", \"cat\", \"dog\"));", "a dogat",
      ["a dog", "a dogat", "停不下來"], 1, "要跳過**整個** `from`，不是一個字。只跳 1，`at` 就留下來了。"),
    twist("q2-end", "`count` 的迴圈", ["Words.java", "i < s.length(); i++", "i <= s.length(); i++"], "System.out.println(Words.count(\"banana\", \"a\"));", "StringIndexOutOfBoundsException",
      ["一樣是 3", "變成 4", "StringIndexOutOfBoundsException"], 2, "長度 6，最後的位置是 5。`i` 是 6 的時候沒有字可以拿。"),
    pick("q2-forever", "`replaceAll(\"lol\", \"lol\", \"lolol\")` 用「換完再從頭找」的寫法，會怎樣？", ["得到 lolol", "停不下來", "得到 lol"], 1, "新的字裡面還有 `lol`，永遠找得到。這就是註解寫「`to` 裡面不會有 `from`」的原因，叫做**前置條件（precondition）**。"),
  ],
});

// ---------- 3: decisions ----------
const p3 = problem(3, {
  title: "if 和 boolean",
  briefing: "else-if 的順序、&& 和 ||、De Morgan。",
  goal: "Turn a rule with several conditions into correct decisions, including the boundaries.",
  techniques: ["else-if order", "&& || !", "De Morgan", "boundaries"],
  files: [
    file("Decide.java", r`
public class Decide {

    /** day：0 是星期日，1 到 5 是平日，6 是星期六。
     *  平常：平日 "7:00"，週末 "10:00"。放假（vacation）：平日 "10:00"，週末 "off"。 */
    public static String alarm(int day, boolean vacation) {
        return "";
    }

    /** 低於 30："freezing"，低於 50："cold"，低於 90："nice"，其他："hot" */
    public static String weather(int temp) {
        return "";
    }

    /** 功課做完了，而且有車或可以走路，才能出門。 */
    public static boolean canGo(boolean homework, boolean ride, boolean walk) {
        return false;
    }

    /** canGo 的相反。只能用 !homework、!ride、!walk，不可以寫 !( ... )。 */
    public static boolean mustStay(boolean homework, boolean ride, boolean walk) {
        return false;
    }
}
`),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        System.out.println(Decide.alarm(1, false));
        System.out.println(Decide.weather(45));
        System.out.println(Decide.canGo(true, false, true));
        System.out.println(Decide.mustStay(true, false, true));
    }
}
`),
    file("PracticeTest.java", r`
import tutor.Check;

public class PracticeTest {
    static void testAlarm() {
        Check.equal("7:00", Decide.alarm(1, false), "alarm(1, false)");
        Check.equal("10:00", Decide.alarm(0, false), "alarm(0, false)");
        Check.equal("10:00", Decide.alarm(5, true), "alarm(5, true)");
        Check.equal("off", Decide.alarm(6, true), "alarm(6, true)");
    }
    static void testWeather() {
        Check.equal("freezing", Decide.weather(29), "weather(29)");
        Check.equal("cold", Decide.weather(30), "weather(30)");
        Check.equal("nice", Decide.weather(50), "weather(50)");
        Check.equal("hot", Decide.weather(90), "weather(90)");
    }
    static void testCanGo() {
        Check.isTrue(Decide.canGo(true, false, true), "canGo(true, false, true)");
        Check.isTrue(!Decide.canGo(true, false, false), "canGo(true, false, false) should be false");
        Check.isTrue(!Decide.canGo(false, true, true), "canGo(false, true, true) should be false");
    }
    static void testMustStay() {
        boolean[] v = {true, false};
        for (boolean h : v) for (boolean r : v) for (boolean w : v) Check.isTrue(Decide.mustStay(h, r, w) == !(h && (r || w)), "mustStay(" + h + ", " + r + ", " + w + ")");
    }
}
`, true),
  ],
  labels: { testAlarm: "alarm：四種情況", testWeather: "weather：剛好在界線上", testCanGo: "canGo", testMustStay: "mustStay：八種都和 canGo 相反" },
  hints: ["alarm：先存一個 `boolean weekend`，後面就很好寫。", "weather：前一個條件不成立，就已經知道至少 30 度了，不用再寫一次。", "mustStay：`!(a && b)` 變成 `!a || !b`，`!(a || b)` 變成 `!a && !b`。"],
  blocks: [
    step("先寫", "code"),
    md("寫 `Decide.java` 的四個方法。\n\n`alarm` 動手前先數：**一共有幾種情況？** 每一種都要有答案。"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("q3-and", "`alarm` ", ["Decide.java", "day == 0 || day == 6", "day == 0 && day == 6"], "System.out.println(Decide.alarm(6, true));", "10:00",
      ["off", "10:00", "7:00"], 1, "一天不可能同時是 0 **又是** 6，所以永遠是 `false`，每天都變平日。中文說「0 和 6 是週末」，code 要寫 `||`。"),
    twist("q3-assign", "`alarm` ", ["Decide.java", "if (vacation) {", "if (vacation = true) {"], "System.out.println(Decide.alarm(1, false));", "10:00",
      ["7:00", "10:00", "不能編譯"], 1, "一個 `=` 是**存進去**，存完的值是 `true`，所以每次都進去。boolean 直接寫 `if (vacation)` 就好。"),
    twist("q3-ifs", "`weather` ", ["Decide.java", "} else if (temp < 50) {", "}\n        if (temp > 0) {"], "System.out.println(Decide.weather(95));", "cold",
      ["hot", "cold", "nice"], 1, "95 也大於 0，所以第一個成立的就是它，後面的都不看了。順序決定誰先被選到。"),
    twist("q3-demorgan", "`mustStay` ", ["Decide.java", "!homework || (!ride && !walk)", "!homework || !(ride && walk)"], "System.out.println(Decide.mustStay(true, false, true));", "true",
      ["一樣是 false", "變成 true", "不能編譯"], 1, "`!(ride && walk)` 等於 `!ride || !walk`：只要少一種就不能出門。原本的意思是**兩種都沒有**。"),
    twist("q3-order", "`canGo` 拿掉括號，", ["Decide.java", "return homework && (ride || walk);", "return homework && ride || walk;"], "System.out.println(Decide.canGo(false, false, true));", "true",
      ["一樣是 false", "變成 true", "不能編譯"], 1, "`&&` 比 `||` 先算，像乘法比加法先。變成「(功課和車) 或走路」，功課沒做也能出門。"),
    pick("q3-dangling", "x 是 5，會印出什麼？", ["A", "B", "什麼都沒有"], 1, "`else` 會配**最近的** `if`，跟縮排無關。外面的 `if` 成立、裡面的不成立，所以印 B。每次都寫大括號就不會猜錯。", "if (x > 0)\n    if (x > 10)\n        System.out.println(\"A\");\nelse\n    System.out.println(\"B\");", [4]),
    pick("q3-braces", "x 是 -1，會印出什麼？", ["什麼都沒有", "bye", "hi 和 bye"], 1, "沒有大括號，`if` 只管**下一行**。`bye` 不在 `if` 裡，一定會印。", "if (x > 0)\n    System.out.println(\"hi\");\n    System.out.println(\"bye\");", [3]),
    pick("q3-short", "name 是 null，會怎樣？", ["NullPointerException", "得到 false", "不能編譯"], 1, "`&&` 左邊是 `false`，右邊就**不看了**（short-circuit），所以不會用 `null` 去叫 `length()`。左右交換就會壞掉。", "boolean ok = name != null && name.length() > 0;"),
  ],
});

// ---------- 4: loops and methods ----------
const p4 = problem(4, {
  title: "迴圈，和 method 的每個部分",
  briefing: "for、while、巢狀迴圈；method 的每個字是什麼意思。",
  goal: "Control loops without a template and explain every part of a method.",
  techniques: ["for vs while", "nested loops", "method signature", "scope"],
  files: [
    file("Loops.java", r`
public class Loops {

    /** 從 from 每次少 step，數到 0 為止，每行一個。countdown(6, 3) → "6 even\n3 odd\n0 even\n" */
    public static String countdown(int from, int step) {
        return "";
    }

    /** triangle(3) → "333\n22\n1\n" */
    public static String triangle(int n) {
        return "";
    }

    /** 每次少最後一個字母，直到沒有字母。shrink("tea") → "tea\nte\nt\n" */
    public static String shrink(String word) {
        return "";
    }

    /** 每一位數字加起來。digitSum(154) → 10 */
    public static int digitSum(int n) {
        return 0;
    }
}
`),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        System.out.print(Loops.countdown(6, 3));
        System.out.print(Loops.triangle(4));
        System.out.print(Loops.shrink("tea"));
        System.out.println(Loops.digitSum(154));
    }
}
`),
    file("PracticeTest.java", r`
import tutor.Check;

public class PracticeTest {
    static void testCountdown() {
        Check.equal("6 even\n3 odd\n0 even\n", Loops.countdown(6, 3), "countdown(6, 3)");
        Check.equal("5 odd\n3 odd\n1 odd\n", Loops.countdown(5, 2), "countdown(5, 2)");
    }
    static void testTriangle() {
        Check.equal("333\n22\n1\n", Loops.triangle(3), "triangle(3)");
    }
    static void testShrink() {
        Check.equal("tea\nte\nt\n", Loops.shrink("tea"), "shrink(\"tea\")");
        Check.equal("", Loops.shrink(""), "shrink(\"\")");
    }
    static void testDigitSum() {
        Check.equal(10, Loops.digitSum(154), "digitSum(154)");
        Check.equal(3, Loops.digitSum(1002), "digitSum(1002)");
    }
}
`, true),
  ],
  labels: { testCountdown: "countdown：0 也要印", testTriangle: "triangle", testShrink: "shrink", testDigitSum: "digitSum" },
  hints: ["countdown：0 也要印，條件要用 `>=`。", "triangle：外圈決定第幾行，內圈決定這一行印幾次。", "shrink：每一圈都要讓 `word` 變短，不然停不下來。", "digitSum：`n % 10` 是最後一位，`n / 10` 把它丟掉。"],
  visualizations: [{ type: "traversal", title: "巢狀迴圈：外圈走一步，內圈跑一輪", modes: ["row-major"], rows: 3, cols: 4 }],
  blocks: [
    step("method 的每個部分", "read"),
    md("點標記的部分，一個一個回答：**它是什麼？有什麼用？** 最後要能自己從頭講一遍。"),
    anatomy("q4-method", "寫 method 的地方", "⟦public⟧ ⟦static⟧ ⟦int⟧ ⟦digitSum⟧(⟦int n⟧) {\n    ⟦int sum = 0;⟧\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    ⟦return sum;⟧\n}", [
      ["`public` 是什麼意思？", ["別的 class 也可以用", "一定要回傳東西", "全部共用一份"], 0, "`private` 就只有自己的 class 能用。方法通常 `public`，欄位通常 `private`。"],
      ["`static` 是什麼意思？", ["這個方法不能改", "不用先 new 物件，用 class 的名字叫", "只能叫一次"], 1, "所以寫 `Loops.digitSum(154)`。沒有 `static` 的方法，要先有物件：`a.deposit(5)`。"],
      ["這個 `int` 是什麼？", ["參數的型別", "回傳型別：做完會交回一個 int", "sum 的型別"], 1, "return type 寫在名字的前面。不交回任何東西就寫 `void`。"],
      ["`digitSum` 是什麼？", ["方法的名字", "變數", "class 的名字"], 0, "呼叫時就用這個名字。**名字＋參數的型別**合起來叫 signature，overloading 就是名字一樣、參數不同。"],
      ["`int n` 是什麼？", ["回傳的東西", "參數：呼叫的人給的值，會存在這裡", "欄位"], 1, "這裡叫 parameter，呼叫時給的 `154` 叫 argument。`n` 是**拷貝**，在方法裡改 `n`，外面的變數不會變。"],
      ["`sum` 可以在別的方法裡用嗎？", ["可以，它在 class 裡", "不可以，方法結束就不見了"], 1, "它是**區域變數**，只活在宣告它的大括號裡。"],
      ["`return sum;` 做了哪兩件事？", ["印出 sum，然後繼續", "交回 sum，而且方法馬上結束", "把 sum 存成欄位"], 1, "`return` 不是 `println`。交回去的值，要有人接：`int x = Loops.digitSum(154);`。"],
    ]),
    anatomy("q4-call", "叫 method 的地方", "⟦int total⟧ = ⟦Loops⟧.⟦digitSum⟧(⟦154⟧);", [
      ["`int total` 在做什麼？", ["接住方法交回來的東西", "告訴方法要收什麼", "再宣告一次方法"], 0, "型別要和回傳型別合。`digitSum` 交回 `int`，所以用 `int` 接。"],
      ["為什麼前面是 `Loops`？", ["因為它是一個物件", "因為方法是 static，用 class 的名字叫"], 1, "大寫開頭通常是 class。小寫開頭（`a.deposit(5)`）通常是物件。"],
      ["為什麼這裡不寫 `int digitSum`？", ["寫了也可以", "型別只在「寫」方法時寫，「叫」的時候不寫"], 1, "寫型別就是在宣告新東西。"],
      ["`154` 會跑到哪裡？", ["存進參數 n", "存進 sum", "直接印出來"], 0, "照順序一個一個放進參數。"],
    ]),
    table("q4-sig", "只看 signature，這樣叫可以嗎？", ["呼叫", "結果"],
      ([["int x = digitSum(154);", "可以"], ["String x = digitSum(154);", "不能編譯：回傳型別不合"], ["int x = digitSum(1.5);", "不能編譯：參數型別不合"], ["int x = digitSum();", "不能編譯：參數數量不對"], ["int x = hello(\"Amy\");", "不能編譯：回傳型別不合"], ["hello(\"Amy\");", "可以"]]).map(([c, a]) => ["`" + c + "`", choose(a, ["可以", "不能編譯：回傳型別不合", "不能編譯：參數型別不合", "不能編譯：參數數量不對"])]),
      "`void` 的方法什麼都沒交回，不能放在 `=` 右邊。", "public static int digitSum(int n)\npublic static void hello(String name)"),
    step("先寫", "code"),
    md("寫 `Loops.java` 的四個方法。\n\n動手前先回答：**知道要跑幾次嗎？** 知道用 `for`，只知道何時停用 `while`。"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    cloze("q4-while", "for 換成 while，三個部分各去哪裡？", "", "\nfor (int i = 10; i > 0; i -= 2) {\n    System.out.println(i);\n}\n\n// 一樣的事：\n▢;\nwhile (▢) {\n    System.out.println(i);\n    ▢;\n}", [
      ["從哪裡開始？", "int i = 10"], ["什麼時候還要繼續？", "i > 0", "0 < i"], ["每一圈最後要做什麼，才不會停不下來？", "i -= 2", "i = i - 2"],
    ], "`for` 只是把這三件事寫在同一行。忘記最後一個，就是無窮迴圈。"),
    twist("q4-bound", "`countdown` ", ["Loops.java", "i >= 0; i -= step", "i > 0; i -= step"], "System.out.print(Loops.countdown(4, 2));", "4 even\n2 even",
      ["少了 0 那一行", "一樣", "停不下來"], 0, "到 0 時 `0 > 0` 是 `false`，就不進去了。每次都要試剛好在界線上的數字。"),
    twist("q4-inner", "`triangle` 的內圈", ["Loops.java", "i <= row; i++", "i <= n; i++"], "System.out.print(Loops.triangle(3));", "333\n222\n111",
      ["變成方形", "一樣", "只有一行"], 0, "內圈的次數不再跟著外圈的 `row` 變，每一行就一樣長。"),
    twist("q4-newline", "`triangle` 把換行搬進內圈，", ["Loops.java", "                r += row;\n            }\n            r += \"\\n\";", "                r += row;\n                r += \"\\n\";\n            }"], "System.out.print(Loops.triangle(2));", "2\n2\n1",
      ["一樣", "每個數字自己一行", "全部在同一行"], 1, "內圈的每一步都換行。想「每一**行**做一次」的事，要放在外圈、內圈的外面。"),
    twist("q4-scope", "`shrink` ", ["Loops.java", "    public static String shrink(String word) {\n        String r = \"\";\n        while (word.length() > 0) {", "    public static String shrink(String word) {\n        while (word.length() > 0) {\n            String r = \"\";"], "System.out.print(Loops.shrink(\"tea\"));", "compile",
      ["只剩最後一行", "不能編譯", "一樣"], 1, "`r` 宣告在 `while` 的大括號裡，出了大括號就不存在，`return r;` 看不到它。"),
    pick("q4-copy", "印出多少？", ["0", "154"], 1, "`n` 拿到的是拷貝。`digitSum` 把自己的 `n` 除到 0，外面的 `x` 沒有動。", "int x = 154;\nLoops.digitSum(x);\nSystem.out.println(x);", [2, 3]),
    md("巢狀迴圈還不順，就看這個："),
    viz(0),
  ],
});

// ---------- 5: a class ----------
const p5 = problem(5, {
  title: "Class：BankAccount",
  briefing: "class 和 object、constructor、this、getter/setter、static。",
  goal: "Write a whole class and explain what belongs to the class and what belongs to each object.",
  techniques: ["class vs object", "constructors and this", "getters and setters", "static"],
  files: [
    file("BankAccount.java", r`
public class BankAccount {
    private String name;
    private int number;
    private double balance;
    private static int made = 0;

    /** 三個欄位都存好，並讓 made 多 1。 */
    public BankAccount(String name, int number, double balance) {
    }

    /** 沒給錢就是 0 元。叫上面那個 constructor 做，不要重寫。 */
    public BankAccount(String name, int number) {
    }

    public String getName() {
        return "";
    }

    public double getBalance() {
        return -1;
    }

    /** 一共做了幾個帳戶。 */
    public static int getMade() {
        return -1;
    }

    /** 換名字。null 或空字串就不改。 */
    public void setName(String name) {
    }

    /** 存錢。amount 大於 0 才存。有存回傳 true。 */
    public boolean deposit(double amount) {
        return false;
    }

    /** 領錢。amount 大於 0，而且錢夠，才能領。有領回傳 true。 */
    public boolean withdraw(double amount) {
        return false;
    }

    /** 例如 "Amy #7: 100.0" */
    public String toString() {
        return "";
    }
}
`),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        BankAccount a = new BankAccount("Amy", 7, 100);
        BankAccount b = new BankAccount("Bo", 8);
        a.withdraw(30);
        b.deposit(50);
        System.out.println(a);
        System.out.println(b);
        System.out.println(BankAccount.getMade());
    }
}
`),
    file("PracticeTest.java", r`
import tutor.Check;

public class PracticeTest {
    static void testConstructor() {
        int n = BankAccount.getMade();
        BankAccount a = new BankAccount("Amy", 7, 100);
        Check.equal("Amy", a.getName(), "getName()");
        Check.equal(100.0, a.getBalance(), 0.001, "getBalance()");
        Check.equal(n + 1, BankAccount.getMade(), "getMade() after one more account");
    }
    static void testShort() {
        int n = BankAccount.getMade();
        BankAccount a = new BankAccount("Bo", 8);
        Check.equal("Bo", a.getName(), "getName()");
        Check.equal(0.0, a.getBalance(), 0.001, "getBalance()");
        Check.equal(n + 1, BankAccount.getMade(), "getMade() after one more account");
    }
    static void testSetName() {
        BankAccount a = new BankAccount("Amy", 7, 0);
        a.setName("Bo");
        Check.equal("Bo", a.getName(), "after setName(\"Bo\")");
        a.setName("");
        Check.equal("Bo", a.getName(), "after setName(\"\")");
        a.setName(null);
        Check.equal("Bo", a.getName(), "after setName(null)");
    }
    static void testDeposit() {
        BankAccount a = new BankAccount("Amy", 7, 10);
        Check.isTrue(a.deposit(5), "deposit(5) should be true");
        Check.isTrue(!a.deposit(-5), "deposit(-5) should be false");
        Check.equal(15.0, a.getBalance(), 0.001, "getBalance() after both");
    }
    static void testWithdraw() {
        BankAccount a = new BankAccount("Amy", 7, 10);
        Check.isTrue(!a.withdraw(11), "withdraw(11) should be false");
        Check.isTrue(!a.withdraw(-1), "withdraw(-1) should be false");
        Check.isTrue(a.withdraw(10), "withdraw(10) should be true");
        Check.equal(0.0, a.getBalance(), 0.001, "getBalance() after withdraw(10)");
    }
    static void testOwn() {
        BankAccount a = new BankAccount("Amy", 7, 10);
        BankAccount b = new BankAccount("Bo", 8, 20);
        b.deposit(5);
        Check.equal(10.0, a.getBalance(), 0.001, "Amy's balance after Bo's deposit");
        Check.equal(25.0, b.getBalance(), 0.001, "Bo's balance");
    }
    static void testToString() {
        Check.equal("Amy #7: 100.0", new BankAccount("Amy", 7, 100).toString(), "toString()");
    }
}
`, true),
  ],
  labels: { testConstructor: "constructor：三個欄位、made", testShort: "只給名字和號碼的 constructor", testSetName: "setName：空的不收", testDeposit: "deposit：先檢查", testWithdraw: "withdraw：可以剛好領完", testOwn: "每個帳戶有自己的錢", testToString: "toString" },
  hints: ["constructor：參數和欄位同名時，`this.name` 是欄位，`name` 是參數。", "一個 constructor 叫另一個來做事，用 `this(...)`，而且要在第一行。", "getter 只有一行 `return`。setter 先檢查，通過才存。", "`withdraw`：錢剛好夠也可以領完。"],
  visualizations: [
    { type: "trace", title: "new 的時候發生什麼事", traceId: "board-new" },
    { type: "trace", title: "static：全部共用一份", traceId: "acct-static" },
    { type: "trace", title: "多寫一個型別，欄位就是 null", traceId: "board-shadow" },
  ],
  blocks: [
    step("class、object、constructor", "read"),
    md("**class 是模板，object 是照模板做出來的東西。** 寫一次 `BankAccount` class，可以 `new` 出很多個帳戶，每個帳戶有自己的名字和錢。"),
    table("q5-word", "是 class、object，還是別的？", ["這是", "叫什麼"],
      ([["`BankAccount`", "class"], ["`new BankAccount(\"Amy\", 7, 100)` 做出來的東西", "object"], ["`a`", "變數：指向一個 object"], ["`BankAccount(\"Amy\", 7, 100)` 會跑的那段 code", "constructor"], ["每個帳戶裡的 `balance`", "欄位"]]).map(([c, a]) => [c, choose(a, ["class", "object", "constructor", "欄位", "變數：指向一個 object"])]),
      "object 也叫 **instance**。變數 `a` 不是帳戶本身，是一個指向帳戶的箭頭。", "BankAccount a = new BankAccount(\"Amy\", 7, 100);"),
    anatomy("q5-class", "class 的每個部分", "public class BankAccount {\n    ⟦private⟧ ⟦double balance;⟧\n    private ⟦static⟧ int made = 0;\n\n    public ⟦BankAccount⟧(⟦double balance⟧) {\n        ⟦this.balance⟧ = ⟦balance⟧;\n        made++;\n    }\n\n    public ⟦double⟧ getBalance() { return balance; }\n    public ⟦void⟧ setBalance(double b) { ⟦if (b >= 0)⟧ balance = b; }\n}", [
      ["為什麼欄位要 `private`？", ["這樣比較快", "外面不能直接亂改，只能透過方法", "這樣才能 new"], 1, "外面寫 `a.balance = -100;` 就不能編譯。要看用 getter，要改用 setter。"],
      ["`double balance;` 寫在方法外面，它是什麼？", ["欄位：每個 object 自己一份", "區域變數：方法結束就不見", "參數"], 0, "物件還在，欄位就在。沒給值時有預設值：數字 0、boolean `false`、物件 `null`。"],
      ["這裡的 `static` 是什麼意思？", ["不能改", "整個 class 只有一份，全部 object 共用", "每個 object 一份"], 1, "所以適合拿來數「一共做了幾個」。"],
      ["怎麼看出這是 constructor？", ["名字和 class 一樣，而且沒有回傳型別", "因為有 public", "因為有參數"], 0, "`new` 的時候會自動跑它，用來把欄位設好。寫成 `void BankAccount` 就變成普通方法了。"],
      ["這個 `balance` 是什麼？", ["欄位", "參數：new 的時候給的值"], 1, "`new BankAccount(100)`，100 就存進這裡。constructor 結束它就不見了，所以要存進欄位。"],
      ["`this.balance` 是哪一個？", ["欄位：這個 object 自己的 balance", "參數"], 0, "`this` 就是「現在這個 object」。"],
      ["等號右邊的 `balance` 是哪一個？", ["欄位", "參數"], 1, "同名時，沒寫 `this` 就是**最近的**那個，也就是參數。"],
      ["getter 為什麼不是 `void`？", ["它要把欄位的值交回去", "它要印出來"], 0, "getter 的回傳型別和欄位一樣。"],
      ["setter 為什麼是 `void`？", ["它只改欄位，不交回東西", "它沒有參數"], 0, "setter 收一個參數，存進欄位。也有人讓它回傳 `boolean`，表示有沒有改成功。"],
      ["這個 `if` 有什麼用？", ["沒有用，可以刪掉", "擋掉不合理的值"], 1, "這就是用 setter 而不是把欄位 `public` 的理由：**門口有檢查**。"],
    ]),
    step("圖解：new 和 static", "read"),
    md("每按一次 Next，先說**哪個箭頭會變**。這個例子的欄位是一個陣列，所以有兩種 `new`：做物件、做陣列。"),
    viz(0),
    md("**static**：沒有寫 `static` 的，每個 object 一份；寫了的，整個 class 一份。"),
    viz(1),
    step("先寫：做得出物件", "code"),
    md("寫兩個 constructor、三個 getter（`getName`、`getBalance`、`getMade`）、`toString`。"),
    step("先寫：會做事", "code"),
    md("寫 `setName`、`deposit`、`withdraw`。\n\n每一個都先問：**什麼情況不可以改？**"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("q5-this", "constructor 裡", ["BankAccount.java", "double balance) {\n        this.name = name;", "double balance) {\n        name = name;", "BankAccount.java:getName"], "System.out.println(new BankAccount(\"Amy\", 7, 100).getName());", "null",
      ["Amy", "null", "不能編譯"], 1, "兩個 `name` 都是參數。參數存給自己，欄位沒有動，還是預設值 `null`。"),
    twist("q5-void", "constructor 多寫一個 void，", ["BankAccount.java", "public BankAccount(String name, int number, double balance)", "public void BankAccount(String name, int number, double balance)"], "System.out.println(new BankAccount(\"Amy\", 7, 100).getName());", "compile",
      ["一樣", "名字是 null", "不能編譯"], 2, "有回傳型別就是普通方法，不是 constructor。所以沒有「收三個東西的 constructor」可以用。"),
    twist("q5-getter", "`getName` ", ["BankAccount.java", "        return name;", "        System.out.println(name);"], "System.out.println(new BankAccount(\"Amy\", 7, 100).getName());", "compile",
      ["印出 Amy", "印出兩次 Amy", "不能編譯"], 2, "簽名說要**交回**一個 `String`，方法裡卻沒有 `return`。`println` 只是給人看，呼叫的人什麼都沒拿到。"),
    twist("q5-shared", "欄位加上 static，", ["BankAccount.java", "    private double balance;", "    private static double balance;", "BankAccount.java:deposit"], "BankAccount a = new BankAccount(\"Amy\", 7, 100); BankAccount b = new BankAccount(\"Bo\", 8, 50); System.out.println(a.getBalance());", "50.0",
      ["100.0", "50.0", "150.0"], 1, "全部帳戶共用一個 `balance`。做 `b` 的時候把它改成 50，`a` 看到的也是 50。"),
    twist("q5-static-this", "`getMade` ", ["BankAccount.java", "        return made;", "        return number;"], "System.out.println(BankAccount.getMade());", "compile",
      ["印出 7", "印出 0", "不能編譯"], 2, "`static` 方法是用 class 叫的，沒有「這個 object」。`number` 每個帳戶都不同，它不知道是誰的。"),
    twist("q5-edge", "`withdraw` ", ["BankAccount.java", "amount <= balance", "amount < balance"], "System.out.println(new BankAccount(\"Amy\", 7, 100).withdraw(100));", "false",
      ["true", "false", "不能編譯"], 1, "剛好領完是最容易漏掉的情況。測試時一定要試**剛好相等**。"),
    step("看 code：哪個物件、活多久", "read"),
    pick("q5-alias", "印出多少？", ["100.0", "150.0"], 1, "只有一個 `new`，所以只有一個帳戶，`a` 和 `b` 都指向它。", "BankAccount a = new BankAccount(\"Amy\", 7, 100);\nBankAccount b = a;\nb.deposit(50);\nSystem.out.println(a.getBalance());", [2, 4]),
    pick("q5-arr", "標記的這行會怎樣？", ["存進第一個帳戶", "NullPointerException", "越界"], 1, "`new BankAccount[3]` 只做了 3 個**格子**，裡面 0 個帳戶，每格都是 `null`。要先 `all[0] = new BankAccount(\"Amy\", 7);`。", "BankAccount[] all = new BankAccount[3];\nall[0].deposit(90);", [2]),
    table("q5-who", "每個名字是哪一種變數？活多久？", ["名字", "哪一種", "活到什麼時候"],
      ([["balance", "欄位", "物件還在就在"], ["years", "參數", "方法結束"], ["total", "區域變數", "方法結束"], ["i", "區域變數", "for 結束"], ["made", "static 變數", "一直都在"]]).map(([n, k, l]) => ["`" + n + "`", choose(k, ["欄位", "參數", "區域變數", "static 變數"]), choose(l, ["物件還在就在", "方法結束", "for 結束", "一直都在"])]),
      "找「宣告在哪個大括號裡」，就知道活多久。", "private double balance;\nprivate static int made = 0;\n\npublic double after(int years) {\n    double total = balance;\n    for (int i = 0; i < years; i++) { total += 5; }\n    return total;\n}"),
    md("欄位是陣列時，最常見的錯：在 constructor 裡**多寫一次型別**。"),
    viz(2),
  ],
});

// ---------- 6: ArrayList ----------
const p6 = problem(6, {
  title: "ArrayList：全部的方法",
  briefing: "add 兩種、get、set、remove、size，和邊走邊刪。",
  goal: "Use every ArrayList method and loop over a list while it changes.",
  techniques: ["add / get / set / remove / size", "wrapper classes", "removing in a loop", "for vs for-each"],
  files: [
    file("Lists.java", r`
import java.util.ArrayList;

public class Lists {

    /** 陣列變清單。{5, 3} → [5, 3] */
    public static ArrayList<Integer> toList(int[] a) {
        return null;
    }

    /** 回傳「新的」清單，順序相反。原本的不能變。 */
    public static ArrayList<Integer> reversed(ArrayList<Integer> list) {
        return null;
    }

    /** 刪掉長度超過 max 的字，回傳刪了幾個。 */
    public static int removeLong(ArrayList<String> list, int max) {
        return 0;
    }

    /** 最小的搬到最前面，其他順序不變。[5, 1, 3] → [1, 5, 3]。空的就不用動。 */
    public static void moveSmallest(ArrayList<Integer> list) {
    }

    /** 第一個 from 換成 to。有換到回傳 true。 */
    public static boolean replace(ArrayList<Integer> list, int from, int to) {
        return false;
    }

    /** list 已經由小到大。把 x 插進去，插完還是由小到大。 */
    public static void insertSorted(ArrayList<Integer> list, int x) {
    }
}
`),
    file("Main.java", r`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> list = Lists.toList(new int[]{5, 1, 3});
        System.out.println(list);
        System.out.println(Lists.reversed(list));
        if (list != null) {
            Lists.moveSmallest(list);
        }
        System.out.println(list);
    }
}
`),
    file("PracticeTest.java", r`
import java.util.*;
import tutor.Check;

public class PracticeTest {
    static ArrayList<Integer> of(int... s) {
        ArrayList<Integer> r = new ArrayList<Integer>();
        for (int x : s) r.add(x);
        return r;
    }
    static void testToList() {
        Check.equal("[5, 3, 5]", "" + Lists.toList(new int[]{5, 3, 5}), "toList({5, 3, 5})");
    }
    static void testReversed() {
        ArrayList<Integer> a = of(1, 2, 3);
        Check.equal("[3, 2, 1]", "" + Lists.reversed(a), "reversed([1, 2, 3])");
        Check.equal("[1, 2, 3]", "" + a, "the original");
    }
    static void testRemoveLong() {
        ArrayList<String> a = new ArrayList<String>();
        a.add("fish");
        a.add("bathtub");
        a.add("computer");
        a.add("cat");
        Check.equal(2, Lists.removeLong(a, 4), "removeLong returns");
        Check.equal("[fish, cat]", "" + a, "after removeLong(list, 4)");
    }
    static void testMoveSmallest() {
        ArrayList<Integer> a = of(5, 1, 3);
        Lists.moveSmallest(a);
        Check.equal("[1, 5, 3]", "" + a, "after moveSmallest([5, 1, 3])");
        ArrayList<Integer> e = of();
        Lists.moveSmallest(e);
        Check.equal("[]", "" + e, "an empty list");
    }
    static void testReplace() {
        ArrayList<Integer> a = of(1000, 2000, 2000);
        Check.isTrue(Lists.replace(a, 2000, 5), "replace(list, 2000, 5) should be true");
        Check.equal("[1000, 5, 2000]", "" + a, "after replace");
        Check.isTrue(!Lists.replace(a, 7, 8), "replace(list, 7, 8) should be false");
    }
    static void testInsertSorted() {
        ArrayList<Integer> a = of(10, 30);
        Lists.insertSorted(a, 20);
        Lists.insertSorted(a, 5);
        Lists.insertSorted(a, 40);
        Check.equal("[5, 10, 20, 30, 40]", "" + a, "after inserting 20, 5, 40 into [10, 30]");
    }
}
`, true),
  ],
  labels: { testToList: "toList：new 和 add", testReversed: "reversed：原本的不變", testRemoveLong: "removeLong：連在一起也要刪乾淨", testMoveSmallest: "moveSmallest", testReplace: "replace：大數字也要對", testInsertSorted: "insertSorted：最前、中間、最後" },
  hints: ["要先 `new ArrayList<Integer>()`，才有清單可以 `add`。", "removeLong：刪掉一個後，後面的往前補。從哪一邊走才不會漏？", "`remove(位置)` 會把刪掉的東西還給你，可以直接拿去 `add`。", "insertSorted：一直往後走，直到遇到不比它小的，或走到底。"],
  visualizations: [
    { type: "array-list", title: "ArrayList：按一個方法，看清單怎麼變" },
    { type: "array-algo", title: "邊走邊刪", algorithms: ["remove-forward", "remove-backward"] },
  ],
  blocks: [
    step("只能放物件", "read"),
    md("**ArrayList 裡不能放 primitive。** `<>` 裡面只能寫 class。要放數字，就用它的 **wrapper class**：一個把 `int` 包起來的物件。"),
    table("q6-wrap", "要放什麼，`<>` 裡寫什麼？", ["要放", "`ArrayList<?>`"],
      ([["int", "Integer"], ["double", "Double"], ["boolean", "Boolean"], ["String", "String"], ["BankAccount", "BankAccount"]]).map(([a, b]) => ["`" + a + "`", choose(b, ["int", "Integer", "double", "Double", "boolean", "Boolean", "String", "BankAccount"])]),
      "小寫開頭的是 primitive，要換成大寫的 wrapper。`String` 和自己寫的 class 本來就是物件，直接放。"),
    pick("q6-box", "`list.add(5)` 給的是 int，為什麼可以？", ["因為 ArrayList 也收 int", "Java 自動把 5 包成 Integer", "其實不能編譯"], 1, "叫 **autoboxing**。拿出來時也會自動拆開：`int x = list.get(0);`。但清單裡放的還是物件，所以比較要用 `equals`。", "ArrayList<Integer> list = new ArrayList<Integer>();\nlist.add(5);", [2]),
    table("q6-parse", "wrapper class 還會做什麼？", ["code", "得到"],
      ([["Integer.parseInt(\"12\") + 1", "13"], ["\"12\" + 1", "\"121\""], ["Integer.MAX_VALUE", "int 放得下的最大數"], ["Integer.MIN_VALUE", "int 放得下的最小數"]]).map(([c, a]) => ["`" + c + "`", choose(a, ["13", "\"121\"", "int 放得下的最大數", "int 放得下的最小數"])]),
      "`parseInt` 把文字變成數字。"),
    step("看動畫：每個方法", "read"),
    md("每個方法看三件事：**收什麼、回傳什麼、後面的有沒有移動**。"),
    viz(0),
    table("q6-sig", "每一行都從 [Amy, Bo, Cy] 重新開始", ["呼叫", "收什麼型別", "回傳型別", "數量"],
      ([["names.add(\"Di\")", "String", "boolean", "多 1"], ["names.add(1, \"Di\")", "int, String", "void", "多 1"], ["names.set(1, \"Di\")", "int, String", "String", "不變"], ["names.get(1)", "int", "String", "不變"], ["names.remove(1)", "int", "String", "少 1"], ["names.remove(\"Bo\")", "Object", "boolean", "少 1"], ["names.size()", "沒有", "int", "不變"]]).map(([c, i, o, n]) => ["`" + c + "`", choose(i, ["沒有", "int", i === "Object" ? "Object" : "String", "int, String"]), choose(o, ["int", "String", "boolean", "void"]), choose(n, ["多 1", "不變", "少 1"])]),
      "`remove` 有兩個版本：給 `int` 是**位置**，回傳被刪的東西；給物件是**內容**，回傳有沒有刪到。這就是 overloading。", "ArrayList<String> names;   // [Amy, Bo, Cy]"),
    step("先寫：加、刪、搬", "code"),
    md("寫 `toList`、`reversed`、`removeLong`、`moveSmallest`。"),
    step("先寫：找、換、插", "code"),
    md("寫 `replace`、`insertSorted`。寫完，`add` 兩種、`get`、`set`、`remove`、`size` 就全部用過了。"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("q6-int", "`toList` ", ["Lists.java", "    public static ArrayList<Integer> toList(int[] a) {\n        ArrayList<Integer> r = new ArrayList<Integer>();", "    public static ArrayList<Integer> toList(int[] a) {\n        ArrayList<int> r = new ArrayList<int>();"], "System.out.println(Lists.toList(new int[]{5, 3}));", "compile",
      ["一樣", "不能編譯"], 1, "`<>` 裡只能放 class。`int` 是 primitive，要寫 `Integer`。"),
    twist("q6-null", "`toList` ", ["Lists.java", "    public static ArrayList<Integer> toList(int[] a) {\n        ArrayList<Integer> r = new ArrayList<Integer>();", "    public static ArrayList<Integer> toList(int[] a) {\n        ArrayList<Integer> r = null;"], "System.out.println(Lists.toList(new int[]{5, 3}));", "NullPointerException",
      ["[5, 3]", "[]", "NullPointerException"], 2, "`r` 只是一個變數，沒有 `new` 就沒有清單。空的清單 `[]` 和 `null` 不一樣。"),
    twist("q6-forward", "`removeLong` 改成從前面走，", ["Lists.java", "int i = list.size() - 1; i >= 0; i--", "int i = 0; i < list.size(); i++"], "ArrayList<String> a = new ArrayList<String>(); a.add(\"fish\"); a.add(\"bathtub\"); a.add(\"computer\"); a.add(\"cat\"); Lists.removeLong(a, 4); System.out.println(a);", "[fish, computer, cat]",
      ["[fish, cat]", "[fish, computer, cat]", "越界"], 1, "刪掉 bathtub 後，computer 補到同一個位置，但 `i` 又加 1，剛好跳過它。"),
    twist("q6-set", "`replace` 裡", ["Lists.java", "list.set(i, to);", "list.add(i, to);"], "ArrayList<Integer> a = Lists.toList(new int[]{1, 2}); Lists.replace(a, 2, 9); System.out.println(a);", "[1, 9, 2]",
      ["[1, 9]", "[1, 9, 2]", "[1, 2, 9]"], 1, "`set` 是換掉，數量不變。`add(位置, 東西)` 是插進去，後面的往後移。"),
    twist("q6-eq", "`replace` 裡", ["Lists.java", "list.get(i).equals(from)", "list.get(i) == Integer.valueOf(from)"], "System.out.println(Lists.replace(Lists.toList(new int[]{2000}), 2000, 5));", "false",
      ["true", "false", "不能編譯"], 1, "`Integer` 是物件，`==` 問的是同一個物件嗎。內容一樣也可能是 `false`，要用 `equals`。"),
    twist("q6-order", "`insertSorted` 的條件交換順序，", ["Lists.java", "i < list.size() && list.get(i) < x", "list.get(i) < x && i < list.size()"], "Lists.insertSorted(Lists.toList(new int[]{10}), 40);", "IndexOutOfBoundsException",
      ["一樣", "IndexOutOfBoundsException", "停不下來"], 1, "`&&` 從左邊先看。先問 `i` 還在範圍裡，才可以 `get(i)`。"),
    pick("q6-remove", "清單是 [7, 5, 1]，`list.remove(1)` 會刪掉誰？", ["1", "5", "7"], 1, "給 `int` 就是**位置**。要刪內容是 1 的，寫 `list.remove(Integer.valueOf(1))`。"),
    pick("q6-each", "for-each 裡面可以 `list.remove(...)` 嗎？", ["可以，比較短", "不可以，會 ConcurrentModificationException"], 1, "for-each 走的時候，清單不能變長或變短。要刪就用 `for`，從後面走。"),
    table("q6-pair", "同一件事，array 和 ArrayList 怎麼寫？", ["我想要", "array：a", "ArrayList：list"],
      ([["知道有幾個", "a.length", "list.size()", ["a.length", "a.length()", "a.size()"], ["list.length", "list.length()", "list.size()"]], ["看位置 i", "a[i]", "list.get(i)", ["a[i]", "a.get(i)", "a(i)"], ["list[i]", "list.get(i)", "list.set(i)"]], ["位置 i 換成 x", "a[i] = x", "list.set(i, x)", ["a[i] = x", "a.set(i, x)", "a[i] == x"], ["list[i] = x", "list.set(i, x)", "list.add(i, x)"]], ["多放一個 x", "要換更大的陣列", "list.add(x)", ["a.add(x)", "要換更大的陣列", "a[a.length] = x"], ["list.add(x)", "list.set(x)", "list[x]"]], ["放 int", "int[]", "ArrayList<Integer>", ["int[]", "Integer()"], ["ArrayList<int>", "ArrayList<Integer>"]]] as [string, string, string, string[], string[]][]).map(([w, a, l, ao, lo]) => [w, choose(a, ao), choose(l, lo)]),
      "三種長度最容易混：array 是 `a.length`，String 是 `s.length()`，ArrayList 是 `list.size()`。"),
    viz(1),
  ],
});

// ---------- 7: 2D arrays ----------
const p7 = problem(7, {
  title: "2D array：每一種迴圈",
  briefing: "巢狀 for、for-each、一列、一欄、對角線。",
  goal: "Pick the right loop for a whole table, a row, a column or a diagonal.",
  techniques: ["new int[r][c]", "nested for and for-each", "row vs column", "resetting per row"],
  files: [
    file("Grid.java", r`
public class Grid {

    /** 做一個 rows 列 cols 欄的陣列，從 0 開始一格一格編號。(2, 3) → {{0, 1, 2}, {3, 4, 5}} */
    public static int[][] numbered(int rows, int cols) {
        return null;
    }

    /** x 出現幾次？用 for-each 寫。 */
    public static int count(int[][] m, int x) {
        return 0;
    }

    /** 第 c 欄的和。 */
    public static int colSum(int[][] m, int c) {
        return 0;
    }

    /** 哪一「列」的和最大？回傳位置。一樣大選前面的。和可能是負的。 */
    public static int biggestRow(int[][] m) {
        return 0;
    }

    /** 每一個 from 都換成 to，回傳換了幾個。格子可能是 null。 */
    public static int replace(String[][] m, String from, String to) {
        return 0;
    }

    /** 對角線（左上往右下）的和。列和欄可能不一樣多。 */
    public static int diagonal(int[][] m) {
        return 0;
    }
}
`),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        int[][] m = {{1, 4, 9}, {11, 4, 3}, {2, 2, 3}};
        System.out.println(Grid.count(m, 4));
        System.out.println(Grid.colSum(m, 0));
        System.out.println(Grid.biggestRow(m));
        System.out.println(Grid.diagonal(m));
    }
}
`),
    file("PracticeTest.java", r`
import java.util.*;
import tutor.Check;

public class PracticeTest {
    static void testNumbered() {
        Check.equal("[[0, 1, 2], [3, 4, 5]]", Arrays.deepToString(Grid.numbered(2, 3)), "numbered(2, 3)");
    }
    static void testCount() {
        Check.equal(3, Grid.count(new int[][]{{4, 7, 8}, {8, 8, 7}}, 8), "count of 8");
        Check.equal(1, Grid.count(new int[][]{{1}, {2, 3}}, 3), "rows of different length");
    }
    static void testColSum() {
        Check.equal(8, Grid.colSum(new int[][]{{1, 2, 3}, {4, 6, 5}}, 1), "colSum(m, 1)");
    }
    static void testBiggestRow() {
        Check.equal(1, Grid.biggestRow(new int[][]{{1, 4}, {9, 4}, {2, 2}}), "biggestRow");
        Check.equal(0, Grid.biggestRow(new int[][]{{2, 2}, {1, 3}}), "biggestRow on a tie");
        Check.equal(1, Grid.biggestRow(new int[][]{{-5, -5}, {-1, -1}}), "biggestRow with negative numbers");
    }
    static void testReplace() {
        String[][] m = {{"red", null}, {"blue", "red"}};
        Check.equal(2, Grid.replace(m, new String("red"), "pink"), "replace returns");
        Check.equal("[[pink, null], [blue, pink]]", Arrays.deepToString(m), "after replace");
    }
    static void testDiagonal() {
        Check.equal(5, Grid.diagonal(new int[][]{{1, 2, 3}, {-1, 4, -3}}), "diagonal of 2 x 3");
        Check.equal(5, Grid.diagonal(new int[][]{{1, 2}, {3, 4}, {5, 6}}), "diagonal of 3 x 2");
    }
}
`, true),
  ],
  labels: { testNumbered: "numbered：new int[列][欄]", testCount: "count：for-each", testColSum: "colSum：只有列在動", testBiggestRow: "biggestRow：每列重新算", testReplace: "replace：遇到 null 不能壞", testDiagonal: "diagonal：不是正方形也可以" },
  hints: ["`m.length` 是幾列，`m[0].length` 是幾欄。", "for-each 的外圈拿到的是**一列**，型別是 `int[]`。", "biggestRow：每一列都要重新從 0 開始加。", "格子可能是 null。讓「一定不是 null」的那個去呼叫 `equals`。", "對角線的列和欄是同一個數字，所以一層迴圈就夠。"],
  visualizations: [
    { type: "traversal", title: "一列一列，還是一欄一欄？", modes: ["row-major", "column-major", "enhanced-for"], rows: 2, cols: 3, hideCode: true },
    { type: "matrix-algo", title: "列、欄、對角線", algorithms: ["row-sum", "column-sum", "main-diagonal"] },
  ],
  blocks: [
    step("看動畫，填迴圈", "read"),
    md("2D array 是「**裝陣列的陣列**」：`m` 裝了幾列，`m[r]` 是一整列。只看一件事：**哪一個變數在動？**"),
    viz(0),
    cloze("q7-row", "一列一列走（最常用）", "", "\nfor (int r = 0; r < ▢; r++) {\n    for (int c = 0; c < ▢; c++) {\n        System.out.print(▢ + \" \");\n    }\n    System.out.println();\n}", [
      ["一共有幾列？", "m.length"], ["一列有幾格？", "m[0].length", "m[r].length"], ["第 r 列、第 c 欄的格子怎麼寫？", "m[r][c]"],
    ], "列永遠寫在前面：`m[列][欄]`。"),
    cloze("q7-col", "一欄一欄走", "", "\nfor (int c = 0; c < ▢; c++) {\n    for (int r = 0; r < ▢; r++) {\n        System.out.print(m[r][c] + \" \");\n    }\n}", [
      ["外圈是欄。一共有幾欄？", "m[0].length"], ["內圈是列。一共有幾列？", "m.length"],
    ], "交換的是**兩個迴圈**，裡面還是 `m[r][c]`。"),
    cloze("q7-each", "用 for-each", "", "\nfor (▢ row : m) {\n    for (▢ v : ▢) {\n        System.out.print(v + \" \");\n    }\n}", [
      ["m 裡面裝的一個東西，是什麼型別？", "int[]"], ["一列裡面裝的一個東西，是什麼型別？", "int"], ["內圈要走哪裡？", "row"],
    ], "for-each 最短，但**不知道位置**，也不能把新的值存回格子。"),
    step("先寫：全部", "code"),
    md("寫 `numbered`（巢狀 for）、`count`（for-each）、`replace`。\n\n先回答：`new String[2][3]` 做好了，**裡面有幾個字？**"),
    step("圖解：一列、一欄、對角線", "read"),
    viz(1),
    step("先寫：一部分", "code"),
    md("寫 `colSum`、`biggestRow`、`diagonal`。先說：**哪個變數不動？**"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("q7-null", "`replace` 裡", ["Grid.java", "from.equals(m[r][c])", "m[r][c].equals(from)"], "Grid.replace(new String[1][2], \"a\", \"b\");", "NullPointerException",
      ["一樣", "NullPointerException", "不能編譯"], 1, "`new String[1][2]` 的格子都是 `null`，不能叫 `null` 去做 `equals`。讓一定有值的站在點的左邊。"),
    twist("q7-bounds", "`replace` 的兩個範圍對調，", ["Grid.java", "        for (int r = 0; r < m.length; r++) {\n            for (int c = 0; c < m[0].length; c++) {", "        for (int r = 0; r < m[0].length; r++) {\n            for (int c = 0; c < m.length; c++) {"], "Grid.replace(new String[2][3], \"a\", \"b\");", "ArrayIndexOutOfBoundsException",
      ["一樣", "ArrayIndexOutOfBoundsException", "變成一欄一欄走"], 1, "`r` 會跑到 2，但只有 2 列（位置 0、1）。要一欄一欄走，是把**迴圈**對調，不是把範圍對調。"),
    twist("q7-reset", "`biggestRow` 裡，把 `sum` 搬到迴圈前面，", ["Grid.java", "        for (int r = 0; r < m.length; r++) {\n            int sum = 0;", "        int sum = 0;\n        for (int r = 0; r < m.length; r++) {"], "System.out.println(Grid.biggestRow(new int[][]{{5, 5}, {1, 1}}));", "1",
      ["0", "1", "不能編譯"], 1, "沒有歸零，第 1 列就從 10 繼續加到 12。變數宣告在哪裡，決定它什麼時候重新開始。"),
    twist("q7-min", "`biggestRow` 裡", ["Grid.java", "int most = Integer.MIN_VALUE;", "int most = 0;"], "System.out.println(Grid.biggestRow(new int[][]{{-5, -5}, {-1, -1}}));", "0",
      ["0", "1", "不能編譯"], 0, "和都是負的，沒有一個比 0 大，所以 `best` 從來沒有換過。找最大時，要從**最小的可能**或第一個開始。"),
    twist("q7-each2", "`count` 的內圈，", ["Grid.java", "for (int v : row) {", "for (int v : m) {"], "System.out.println(Grid.count(new int[][]{{1, 2}}, 2));", "compile",
      ["一樣", "不能編譯"], 1, "`m` 裡面裝的是一列一列，也就是 `int[]`，不是 `int`。"),
    step("看 code：型別", "read"),
    table("q7-types", "每拿掉一組 []，型別就變一次", ["code", "型別", "現在是"],
      ([["m", "String[][]", "2 列"], ["m[1]", "String[]", "3 個格子"], ["m[1][2]", "String", "null"], ["m.length", "int", "2 列"], ["m[0].length", "int", "3 個格子"]]).map(([c, t, v]) => ["`" + c + "`", choose(t, ["String[][]", "String[]", "String", "int"]), choose(v, ["2 列", "3 個格子", "null"])]),
      "做好的時候只有格子，沒有字。`int[][]` 的格子則是 0。", "String[][] m = new String[2][3];"),
  ],
});

// ---------- 8: searching ----------
const p8 = problem(8, {
  title: "Search 專題",
  briefing: "一個一個找、找最小、binary search。先看圖，再填空，最後自己寫。",
  goal: "Write linear and binary search from memory and know when each one works.",
  techniques: ["linear search", "index vs value", "binary search", "array and ArrayList versions"],
  files: [
    file("Search.java", r`
import java.util.ArrayList;

public class Search {

    /** 一個一個找。回傳第一個 target 的位置，沒有就 -1。 */
    public static int find(int[] a, int target) {
        return 0;
    }

    /** 同樣的事，換成 ArrayList 和 String。 */
    public static int find(ArrayList<String> list, String target) {
        return 0;
    }

    /** 最小的在哪個「位置」？a 至少有一個數字。 */
    public static int minIndex(int[] a) {
        return 0;
    }

    /** a 已經由小到大。每次丟掉一半。沒有就 -1。 */
    public static int binary(int[] a, int target) {
        return 0;
    }
}
`),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        int[] a = {1, 3, 6, 8, 9, 12, 15};
        System.out.println(Search.find(a, 8));
        System.out.println(Search.minIndex(a));
        System.out.println(Search.binary(a, 12));
    }
}
`),
    file("PracticeTest.java", r`
import java.util.*;
import tutor.Check;

public class PracticeTest {
    static void testFind() {
        Check.equal(2, Search.find(new int[]{6, 3, 8, 8}, 8), "find 8 in 6, 3, 8, 8");
        Check.equal(-1, Search.find(new int[]{6, 3}, 5), "find 5 in 6, 3");
    }
    static void testFindList() {
        ArrayList<String> a = new ArrayList<String>();
        a.add("cat");
        a.add("dog");
        Check.equal(1, Search.find(a, new String("dog")), "find \"dog\"");
        Check.equal(-1, Search.find(a, "cow"), "find \"cow\"");
    }
    static void testMinIndex() {
        Check.equal(1, Search.minIndex(new int[]{20, -3, 5}), "minIndex of 20, -3, 5");
        Check.equal(0, Search.minIndex(new int[]{4}), "minIndex of 4");
    }
    static void testBinary() {
        int[] a = {1, 3, 6, 8, 9, 12, 15};
        for (int i = 0; i < a.length; i++) Check.equal(i, Search.binary(a, a[i]), "binary search for " + a[i]);
        Check.equal(-1, Search.binary(a, 7), "binary search for 7");
        Check.equal(-1, Search.binary(a, 99), "binary search for 99");
    }
}
`, true),
  ],
  labels: { testFind: "find：int[]", testFindList: "find：ArrayList<String>", testMinIndex: "minIndex：回傳位置", testBinary: "binary：第一個、最後一個、沒有" },
  hints: ["find：看完**全部**都沒有，才能說 -1。", "minIndex：記住的是**位置**，比較的是 `a[位置]`。", "binary：中間太小，就丟掉左半邊，所以 `lo` 要移到 `mid` 的下一個。"],
  visualizations: [
    { type: "array-algo", title: "一個一個找", algorithms: ["find"], hideCode: true },
    { type: "array-algo", title: "Binary search：每次丟掉一半", algorithms: ["binary"], hideCode: true },
  ],
  blocks: [
    step("挖空：一個一個找", "read"),
    md(CLOZE_INTRO),
    viz(0),
    cloze("q8-find", "在 int[] 裡找", "Search.java", "\nfor (int i = 0; i < ▢; i++) {\n    if (▢) {\n        return ▢;\n    }\n}\nreturn ▢;", [
      ["一共要看幾格？", "a.length"], ["怎樣算找到？", "a[i] == target", "target == a[i]"], ["找到時，要回傳位置還是值？", "i"], ["全部看完都沒有，回傳什麼？", "-1"],
    ], "`return -1;` 在迴圈**外面**：看完全部，才能說沒有。"),
    cloze("q8-list", "換成 ArrayList<String>，哪裡不一樣？", "Search.java", "\nfor (int i = 0; i < ▢; i++) {\n    if (▢) {\n        return i;\n    }\n}\nreturn -1;", [
      ["ArrayList 有幾個，怎麼問？", "list.size()"], ["拿出第 i 個，比 String 的內容", "list.get(i).equals(target)", "target.equals(list.get(i))"],
    ], "只有兩個地方變：`length` → `size()`，`a[i] ==` → `get(i).equals`。想法完全一樣。"),
    step("挖空：binary search", "read"),
    md("**一定要先排好。** 看中間那個，就知道該丟掉哪一半。每一步都問：**哪些格子已經不可能了？**"),
    viz(1),
    cloze("q8-binary", "填完要能說出每一格為什麼", "Search.java", "\nint lo = 0, hi = ▢;\nwhile (▢) {\n    int mid = ▢;\n    if (a[mid] == target) return ▢;\n    if (▢) lo = ▢;\n    else hi = ▢;\n}\nreturn -1;", [
      ["最後一格的位置是多少？", "a.length - 1"], ["什麼時候還有格子可以看？（只剩一格也要看）", "lo <= hi", "hi >= lo"], ["中間的位置怎麼算？", "(lo + hi) / 2"], ["找到了，回傳什麼？", "mid"],
      ["中間太小，怎麼寫？", "a[mid] < target", "target > a[mid]"], ["太小：丟掉左半邊和中間，新的開頭在哪？", "mid + 1"], ["太大：丟掉右半邊和中間，新的結尾在哪？", "mid - 1"],
    ], "`mid` 自己已經看過了，所以是 `mid + 1` 和 `mid - 1`，不是 `mid`。寫成 `mid` 可能停不下來。"),
    pick("q8-sorted", "為什麼 binary search 一定要先排好？", ["不然會越界", "不然不知道該丟掉哪一半", "不然數字會重複"], 1, "中間太小就丟掉左邊。這只有在左邊都更小的時候才對。"),
    table("q8-cost", "1000 個數字，最多要看幾個？", ["方法", "最多看幾個", "要先排好嗎"],
      [["一個一個找", choose("1000", ["10", "500", "1000"]), choose("不用", ["要", "不用"])], ["binary search", choose("10", ["10", "500", "1000"]), choose("要", ["要", "不用"])]],
      "每次剩一半：1000 → 500 → 250 → … → 1，大約 10 次。"),
    step("自己寫", "code"),
    md("不看剛剛的填空，寫出四個方法。`minIndex` 沒有填過，下一題排序會用到它的想法。\n\n兩個 `find` 名字一樣，Java 怎麼知道要叫哪一個？"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("q8-early", "`find` 的迴圈裡多一行，", ["Search.java", "            if (a[i] == target) {\n                return i;\n            }\n", "            if (a[i] == target) {\n                return i;\n            }\n            return -1;\n"], "System.out.println(Search.find(new int[]{6, 3, 8}, 8));", "-1",
      ["2", "-1", "不能編譯"], 1, "看第一格不是，就馬上回答沒有。`return` 會結束整個方法。"),
    twist("q8-eq", "`find`（ArrayList）", ["Search.java", "list.get(i).equals(target)", "list.get(i) == target"], "ArrayList<String> a = new ArrayList<String>(); a.add(\"cat\"); System.out.println(Search.find(a, new String(\"cat\")));", "-1",
      ["0", "-1", "不能編譯"], 1, "內容一樣，但不是同一個物件。String 要用 `equals`。"),
    twist("q8-index", "`minIndex` 裡", ["Search.java", "                min = i;", "                min = a[i];"], "System.out.println(Search.minIndex(new int[]{20, -3, 5}));", "ArrayIndexOutOfBoundsException",
      ["1", "-3", "ArrayIndexOutOfBoundsException"], 2, "`min` 存的應該是**位置**，卻存了值 -3。下一圈看 `a[min]` 就是 `a[-3]`。先決定變數存的是位置還是值，就不要混。"),
    twist("q8-last", "`binary` ", ["Search.java", "while (lo <= hi) {", "while (lo < hi) {"], "System.out.println(Search.binary(new int[]{1, 3, 6}, 6));", "-1",
      ["2", "-1", "停不下來"], 1, "剩最後一格（`lo` 和 `hi` 都是 2）時就不看了，剛好漏掉 6。"),
    twist("q8-hi", "`binary` ", ["Search.java", "hi = a.length - 1;", "hi = a.length;"], "System.out.println(Search.binary(new int[]{1, 3, 6}, 9));", "ArrayIndexOutOfBoundsException",
      ["一樣是 -1", "ArrayIndexOutOfBoundsException", "停不下來"], 1, "找比全部都大的數字，會一直往右，最後看到 `a[3]`，但最後一格是 2。"),
  ],
});

// ---------- 9: sorting ----------
const p9 = problem(9, {
  title: "Sort 專題",
  briefing: "selection sort 和 insertion sort。先看圖，再填空，最後自己寫。",
  goal: "Write selection and insertion sort from memory and recognise them half-way through.",
  techniques: ["selection sort", "insertion sort", "swapping", "compareTo and set"],
  files: [
    file("Sort.java", r`
import java.util.ArrayList;

public class Sort {

    /** 選擇排序，由小到大。直接改 a。 */
    public static void selection(int[] a) {
    }

    /** 插入排序，由小到大。直接改 a。 */
    public static void insertion(int[] a) {
    }

    /** 選擇排序，換成 ArrayList 和 String，照字母順序。 */
    public static void selection(ArrayList<String> list) {
    }
}
`),
    file("Main.java", r`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] a = {6, 3, 8, 1};
        Sort.selection(a);
        System.out.println(Arrays.toString(a));
        int[] b = {6, 3, 8, 1};
        Sort.insertion(b);
        System.out.println(Arrays.toString(b));
    }
}
`),
    file("PracticeTest.java", r`
import java.util.*;
import tutor.Check;

public class PracticeTest {
    static void testSelection() {
        int[] a = {6, 3, 8, 1, 3};
        Sort.selection(a);
        Check.equal("[1, 3, 3, 6, 8]", Arrays.toString(a), "after selection({6, 3, 8, 1, 3})");
    }
    static void testInsertion() {
        int[] a = {6, 3, 8, 1, 3};
        Sort.insertion(a);
        Check.equal("[1, 3, 3, 6, 8]", Arrays.toString(a), "after insertion({6, 3, 8, 1, 3})");
    }
    static void testSelectionList() {
        ArrayList<String> a = new ArrayList<String>();
        a.add("dog");
        a.add("cat");
        a.add("ant");
        Sort.selection(a);
        Check.equal("[ant, cat, dog]", "" + a, "after selection([dog, cat, ant])");
    }
}
`, true),
  ],
  labels: { testSelection: "selection：int[]", testInsertion: "insertion：int[]", testSelectionList: "selection：ArrayList<String>" },
  hints: ["selection：找出 i 之後最小的**位置**，和第 i 格交換。", "交換要三行：先把一個存進 `temp`。", "insertion：拿起 `x`，比它大的往右移一格，空出來的位置放 `x`。", "ArrayList 沒有 `=`：讀用 `get`，寫用 `set`。String 比大小用 `compareTo`。"],
  visualizations: [
    { type: "array-algo", title: "Selection sort", algorithms: ["selection"], hideCode: true },
    { type: "array-algo", title: "Insertion sort", algorithms: ["insertion"], hideCode: true },
  ],
  blocks: [
    step("挖空：selection sort", "read"),
    md("**每一輪找出剩下最小的，換到前面。** 先按動畫，每一步前先猜下一步長怎樣。"),
    viz(0),
    cloze("q9-sel", "selection sort：回答右邊的問題，就是要填的 code", "Sort.java", "\nfor (int i = 0; i < a.length - 1; i++) {\n    int min = ▢;\n    for (int j = ▢; j < ▢; j++) {\n        if (▢) min = ▢;\n    }\n    int temp = ▢;\n    a[i] = ▢;\n    a[min] = ▢;\n}", [
      ["這一輪，先假設最小的在哪個位置？", "i"], ["從它的下一個開始比", "i + 1"], ["比到哪裡為止？", "a.length"], ["第 j 格比目前最小的還小嗎？", "a[j] < a[min]", "a[min] > a[j]"], ["是的話，記住哪個位置？", "j"],
      ["交換：等一下會被蓋掉的是誰？先存起來", "a[i]"], ["把最小的放到前面", "a[min]"], ["原本前面那個，現在在哪裡？", "temp"],
    ], "分成兩半來記：**前 5 格是「找最小的位置」**（就是 `minIndex`），**後 3 格是「交換」**。"),
    step("挖空：insertion sort", "read"),
    md("**左邊一直是排好的，每一輪把下一個插進去。** 像整理手上的牌。"),
    viz(1),
    cloze("q9-ins", "insertion sort：回答右邊的問題，就是要填的 code", "Sort.java", "\nfor (int i = ▢; i < a.length; i++) {\n    int x = ▢;\n    int j = ▢;\n    while (▢ && ▢) {\n        a[j + 1] = ▢;\n        ▢;\n    }\n    ▢ = x;\n}", [
      ["第 0 個自己就是排好的，所以從第幾個開始插？", "1"], ["拿起這一輪要插的那張牌", "a[i]"], ["從它左邊的那一個開始比", "i - 1"], ["還沒超過最左邊", "j >= 0", "j > -1"], ["左邊這個比 x 大", "a[j] > x", "x < a[j]"], ["把它往右移一格", "a[j]"], ["再看更左邊一個", "j--", "j = j - 1", "j -= 1"], ["停下來時，空位在 j 的右邊", "a[j + 1]"],
    ], "`while` 停下來有兩種原因：走到最左邊，或遇到不比 `x` 大的。兩種情況，空位都在 `j + 1`。"),
    table("q9-rounds", "從 6, 3, 8, 1 開始，這是哪一種？", ["第 1 輪結束後", "哪一種排序"],
      [["1, 3, 8, 6", choose("selection", ["selection", "insertion"])], ["3, 6, 8, 1", choose("insertion", ["selection", "insertion"])]],
      "selection 先把**最小的**換到前面，所以第一格一定是 1。insertion 只把下一個（3）插進左邊排好的部分。"),
    table("q9-diff", "兩種差在哪裡？", ["問題", "selection", "insertion"],
      [["每一輪在做什麼", choose("找最小的，交換", ["找最小的，交換", "拿下一個，插進左邊"]), choose("拿下一個，插進左邊", ["找最小的，交換", "拿下一個，插進左邊"])], ["第 k 輪後，左邊 k 個", choose("就是最後的位置", ["就是最後的位置", "排好了，但還可能移動"]), choose("排好了，但還可能移動", ["就是最後的位置", "排好了，但還可能移動"])], ["本來就排好了，會比較快嗎", choose("不會，還是全部比", ["會，很快就停", "不會，還是全部比"]), choose("會，很快就停", ["會，很快就停", "不會，還是全部比"])]],
      "考試最常問的就是「第幾輪之後長怎樣」。"),
    step("自己寫", "code"),
    md("不看填空，寫出 `selection` 和 `insertion`。\n\n第三個把 `int[]` 換成 `ArrayList<String>`：想法一樣，只換 `a[i]`、`a.length`、`<` 的寫法。"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    cloze("q9-list", "ArrayList<String> 的版本，中間這一段", "Sort.java", "\n    if (▢ < 0) min = j;\n}\nString temp = ▢;\n▢;\n▢;", [
      ["第 j 個排在第 min 個前面嗎？", "list.get(j).compareTo(list.get(min))"], ["先存起來", "list.get(i)"], ["位置 i 換成最小的那個", "list.set(i, list.get(min))"], ["位置 min 換成 temp", "list.set(min, temp)"],
    ], "String 不能用 `<` 比，要用 `compareTo` 再和 0 比。`list.get(i) = x` 不能編譯，寫進去要用 `set`。"),
    twist("q9-start", "`selection`（int[]）裡", ["Sort.java", "a.length - 1; i++) {\n            int min = i;", "a.length - 1; i++) {\n            int min = 0;"], "int[] a = {1, 3, 2}; Sort.selection(a); System.out.println(Arrays.toString(a));", "[3, 1, 2]",
      ["[1, 2, 3]", "[3, 1, 2]", "停不下來"], 1, "第 0 格已經排好了，卻一直被當成最小，又被換走。應該從 `i` 開始比。"),
    twist("q9-swap", "`selection`（int[]）的交換", ["Sort.java", "            a[min] = temp;", "            a[min] = a[i];"], "int[] a = {6, 1}; Sort.selection(a); System.out.println(Arrays.toString(a));", "[1, 1]",
      ["[1, 6]", "[1, 1]", "[6, 1]"], 1, "`a[i]` 上一行已經被蓋掉了，舊的值只剩 `temp` 記得。"),
    twist("q9-order", "`insertion` 的條件交換順序，", ["Sort.java", "j >= 0 && a[j] > x", "a[j] > x && j >= 0"], "int[] a = {3, 1}; Sort.insertion(a); System.out.println(Arrays.toString(a));", "ArrayIndexOutOfBoundsException",
      ["[1, 3]", "ArrayIndexOutOfBoundsException", "停不下來"], 1, "`j` 變成 -1 時，先看了 `a[-1]`。要先確定位置合法，才能看那一格。"),
    twist("q9-dir", "`insertion` ", ["Sort.java", "a[j] > x", "a[j] < x"], "int[] a = {6, 3, 8, 1}; Sort.insertion(a); System.out.println(Arrays.toString(a));", "[8, 6, 3, 1]",
      ["[1, 3, 6, 8]", "[8, 6, 3, 1]", "越界"], 1, "只有這個比較決定方向。要由大到小，改這一個就好。"),
    twist("q9-swap2", "`selection`（ArrayList）的兩行交換順序，", ["Sort.java", "            list.set(i, list.get(min));\n            list.set(min, temp);", "            list.set(min, temp);\n            list.set(i, list.get(min));"], "ArrayList<String> a = new ArrayList<String>(); a.add(\"b\"); a.add(\"a\"); Sort.selection(a); System.out.println(a);", "[b, b]",
      ["[a, b]", "[b, b]", "[a, a]"], 1, "`temp` 存的是位置 i 的 `b`。先把它放進 min，`a` 就不見了，再拿 `get(min)` 也只拿到 `b`。**被存起來的那個，要最先被蓋掉。**"),
  ],
});

// ---------- 10: inheritance ----------
const p10 = problem(10, {
  title: "繼承：SavingsAccount",
  briefing: "extends、super、override、overload、equals、compareTo、多型。",
  goal: "Extend a class, override what differs and predict which version runs.",
  techniques: ["extends and super", "overriding vs overloading", "equals and compareTo", "polymorphism"],
  files: [
    file("SavingsAccount.java", r`
public class SavingsAccount extends BankAccount {
    private double rate;

    /** 名字和錢交給父類別存，rate 自己存。 */
    public SavingsAccount(String name, double balance, double rate) {
        super("", 0);
    }

    /** 加一次利息：錢乘以 rate。 */
    public void addInterest() {
    }

    /** 加 years 次利息。 */
    public void addInterest(int years) {
    }

    // TODO：SavingsAccount 不收費。覆寫 fee()，回傳 0。

    // TODO：覆寫 toString()，接在父類別的後面："Bo: 100.0 (savings)"
}
`),
    file("BankAccount.java", r`
public class BankAccount implements Comparable<BankAccount> {
    private String name;
    private double balance;

    public BankAccount(String name, double balance) {
        this.name = name;
        this.balance = balance;
    }

    public String getName() { return name; }
    public double getBalance() { return balance; }

    public void deposit(double amount) {
        balance += amount;
    }

    public double fee() {
        return 5;
    }

    public double afterFee() {
        return balance - fee();
    }

    public String toString() {
        return name + ": " + balance;
    }

    /** 名字一樣，錢也一樣，就算相等。 */
    @Override
    public boolean equals(Object o) {
        if (!(o instanceof BankAccount)) {
            return false;
        }
        // TODO：把 o 當成 BankAccount 來看，再比
        return this == o;
    }

    /** 錢比 other 少：負數。一樣：0。比較多：正數。 */
    public int compareTo(BankAccount other) {
        return 0;
    }
}
`),
    file("Bank.java", r`
import java.util.ArrayList;

public class Bank {

    /** 錢最多的帳戶。用 compareTo。一樣多選前面的。至少有一個。 */
    public static BankAccount richest(ArrayList<BankAccount> all) {
        return null;
    }

    /** 裡面有幾個 SavingsAccount？ */
    public static int countSavings(ArrayList<BankAccount> all) {
        return 0;
    }
}
`),
    file("Main.java", r`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        ArrayList<BankAccount> all = new ArrayList<BankAccount>();
        all.add(new BankAccount("Amy", 80));
        all.add(new SavingsAccount("Bo", 100, 0.1));
        for (BankAccount b : all) {
            System.out.println(b + ", after fee: " + b.afterFee());
        }
        System.out.println(Bank.richest(all));
        System.out.println(Bank.countSavings(all));
    }
}
`),
    file("PracticeTest.java", r`
import java.util.*;
import tutor.Check;

public class PracticeTest {
    static ArrayList<BankAccount> all() {
        ArrayList<BankAccount> all = new ArrayList<BankAccount>();
        all.add(new BankAccount("Amy", 80));
        all.add(new SavingsAccount("Bo", 100, 0.1));
        all.add(new BankAccount("Cy", 100));
        return all;
    }
    static void testConstructor() {
        SavingsAccount s = new SavingsAccount("Bo", 100, 0.1);
        Check.equal("Bo", s.getName(), "getName()");
        Check.equal(100.0, s.getBalance(), 0.001, "getBalance()");
    }
    static void testInterest() {
        SavingsAccount s = new SavingsAccount("Bo", 100, 0.1);
        s.addInterest();
        Check.equal(110.0, s.getBalance(), 0.001, "after addInterest()");
        s.addInterest(2);
        Check.equal(133.1, s.getBalance(), 0.001, "after addInterest(2)");
    }
    static void testFee() {
        BankAccount s = new SavingsAccount("Bo", 100, 0.1);
        Check.equal(100.0, s.afterFee(), 0.001, "afterFee() of a SavingsAccount");
        Check.equal(95.0, new BankAccount("Amy", 100).afterFee(), 0.001, "afterFee() of a BankAccount");
    }
    static void testToString() {
        Check.equal("Bo: 100.0 (savings)", new SavingsAccount("Bo", 100, 0.1).toString(), "toString()");
    }
    static void testEquals() {
        Object a = new BankAccount("Amy", 5);
        Check.isTrue(a.equals(new BankAccount(new String("Amy"), 5)), "same name and balance should be equal");
        Check.isTrue(!a.equals(new BankAccount("Amy", 6)), "different balance should not be equal");
        Check.isTrue(!a.equals("Amy: 5.0"), "an account never equals a String");
        ArrayList<BankAccount> l = new ArrayList<BankAccount>();
        l.add(new BankAccount("Amy", 5));
        Check.isTrue(l.contains(a), "contains uses your equals");
    }
    static void testCompareTo() {
        BankAccount lo = new BankAccount("A", 5.2), hi = new BankAccount("B", 5.7);
        Check.isTrue(lo.compareTo(hi) < 0, "5.2 compared to 5.7 should be negative");
        Check.isTrue(hi.compareTo(lo) > 0, "5.7 compared to 5.2 should be positive");
        Check.equal(0, lo.compareTo(new BankAccount("C", 5.2)), "5.2 compared to 5.2");
    }
    static void testRichest() {
        Check.equal("Bo", Bank.richest(all()).getName(), "richest of Amy 80, Bo 100, Cy 100");
    }
    static void testCount() {
        Check.equal(1, Bank.countSavings(all()), "countSavings");
    }
}
`, true),
  ],
  labels: { testConstructor: "SavingsAccount 的 constructor", testInterest: "addInterest：兩個版本", testFee: "覆寫 fee：afterFee 跟著變", testToString: "覆寫 toString", testEquals: "equals：清單的 contains 也會用到", testCompareTo: "compareTo", testRichest: "richest", testCount: "countSavings" },
  hints: ["`name` 和 `balance` 是父類別的 private，只能交給 `super(name, balance)` 存。", "addInterest：用父類別已經有的 `deposit` 和 `getBalance`。", "toString：先用 `super.toString()` 拿到父類別的版本，再接上去。", "equals：`BankAccount other = (BankAccount) o;`，再比名字和錢。", "compareTo：不能直接 `return balance - other.balance;`，因為要回傳 int。"],
  visualizations: [{ type: "trace", title: "afterFee() 會用到誰的 fee()？", traceId: "best-of" }],
  blocks: [
    step("先寫：SavingsAccount", "code"),
    md("寫 constructor、兩個 `addInterest`，再覆寫 `fee` 和 `toString`。\n\n先看 `BankAccount.java`，說說看：**哪些東西已經有了，不用寫？**"),
    step("圖解：跑誰的版本", "read"),
    md("`afterFee()` 寫在父類別，裡面呼叫 `fee()`。如果物件是 `SavingsAccount`，會跑哪一個 `fee()`？"),
    viz(0),
    anatomy("q10-class", "子類別的每個部分", "public class SavingsAccount ⟦extends BankAccount⟧ {\n    private double rate;\n\n    public SavingsAccount(String name, double balance, double rate) {\n        ⟦super(name, balance);⟧\n        this.rate = rate;\n    }\n\n    ⟦@Override⟧\n    public String toString() {\n        return ⟦super.toString()⟧ + \" (savings)\";\n    }\n}", [
      ["`extends BankAccount` 是什麼意思？", ["裡面有一個 BankAccount", "是一種 BankAccount，它有的我都有", "複製一份 BankAccount 的 code"], 1, "「是一種」（is-a）用 `extends`。「裡面有」（has-a）用欄位。一個 class 只能有**一個**父類別。"],
      ["`super(...)` 在做什麼？", ["叫父類別的 constructor", "叫父類別的 toString", "做一個新的 BankAccount"], 0, "一定要在第一行。父類別的 `private` 欄位，只能這樣交給它存。"],
      ["`@Override` 有什麼用？", ["一定要寫才能跑", "請 Java 檢查：真的有覆寫到父類別的方法"], 1, "名字或參數打錯時，Java 會馬上告訴你，不會變成另一個方法。"],
      ["為什麼要寫 `super.`？", ["叫父類別的版本，不然會叫到自己", "因為 toString 是 private"], 0, "不寫就是自己叫自己，停不下來。"],
    ]),
    step("先寫：比較和多型", "code"),
    md("寫 `BankAccount` 的 `equals`、`compareTo`，再寫 `Bank` 的 `richest`、`countSavings`。\n\n`instanceof` 讀成「**是不是這一種？**」就好。"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("q10-no-super", "constructor 裡，把這行刪掉，", ["SavingsAccount.java", "        super(name, balance);\n", "", "BankAccount.java:BankAccount"], "System.out.println(new SavingsAccount(\"Bo\", 100, 0.1).getName());", "compile",
      ["名字變成 null", "不能編譯", "一樣"], 1, "沒寫時，Java 會自動加 `super();`。但父類別沒有空的 constructor，所以不能編譯。"),
    twist("q10-private", "`addInterest` 裡", ["SavingsAccount.java", "getBalance() * rate", "balance * rate"], "SavingsAccount s = new SavingsAccount(\"Bo\", 100, 0.1); s.addInterest(); System.out.println(s.getBalance());", "compile",
      ["一樣", "不能編譯"], 1, "`balance` 在父類別是 `private`。子類別的物件裡有它，但不能直接碰，要用 `getBalance()`。"),
    twist("q10-overload", "`fee` 的簽名", ["SavingsAccount.java", "    @Override\n    public double fee() {", "    public double fee(int x) {", "BankAccount.java:fee", "BankAccount.java:afterFee"], "System.out.println(new SavingsAccount(\"Bo\", 100, 0.1).afterFee());", "95.0",
      ["100.0", "95.0", "不能編譯"], 1, "參數不同，就只是 overloading，`afterFee()` 還是用父類別的 `fee()`。寫 `@Override` 的話，Java 會馬上告訴你沒有覆寫到。"),
    twist("q10-forever", "`toString` 裡", ["SavingsAccount.java", "return super.toString() + \" (savings)\";", "return toString() + \" (savings)\";", "BankAccount.java:toString"], "System.out.println(new SavingsAccount(\"Bo\", 100, 0.1));", "StackOverflowError",
      ["一樣", "一直叫自己，直到壞掉", "不能編譯"], 1, "沒有 `super.`，就是叫自己的版本，自己又叫自己，永遠不會結束。"),
    twist("q10-equals", "`equals` 的簽名", ["BankAccount.java", "    @Override\n    public boolean equals(Object o) {", "    public boolean equals(BankAccount o) {"], "ArrayList<BankAccount> l = new ArrayList<BankAccount>(); l.add(new BankAccount(\"Amy\", 5)); System.out.println(l.contains(new BankAccount(\"Amy\", 5)));", "false",
      ["true", "false", "不能編譯"], 1, "`contains` 只認得 `equals(Object)`。參數寫成 `BankAccount` 是另一個方法，原本的還在，問的是同一個物件嗎。"),
    twist("q10-tie", "`richest` 裡", ["Bank.java", "b.compareTo(best) > 0", "b.compareTo(best) >= 0", "BankAccount.java:compareTo"], "ArrayList<BankAccount> l = new ArrayList<BankAccount>(); l.add(new BankAccount(\"A\", 5)); l.add(new BankAccount(\"B\", 5)); System.out.println(Bank.richest(l).getName());", "B",
      ["A", "B", "不能編譯"], 1, "一樣多也會換人，所以變成選後面的。"),
    step("看 code：編譯看誰，執行看誰", "read"),
    table("q10-poly", "可以編譯嗎？可以的話，跑誰的版本？", ["code", "結果"],
      ([["x.fee()", "SavingsAccount 的"], ["x.toString()", "SavingsAccount 的"], ["x.getName()", "BankAccount 的"], ["x.afterFee()", "BankAccount 的"], ["x.addInterest()", "不能編譯"], ["SavingsAccount y = x;", "不能編譯"]]).map(([c, a]) => ["`" + c + "`", choose(a, ["BankAccount 的", "SavingsAccount 的", "不能編譯"])]),
      "**編譯**看宣告的型別：`x` 是 `BankAccount`，它沒有 `addInterest()`。**執行**看真正的物件：物件是 `SavingsAccount`，就用它覆寫的版本。", "BankAccount x = new SavingsAccount(\"Bo\", 100, 0.1);", [1]),
    table("q10-words", "這是哪一種？", ["情況", "叫什麼"],
      ([["SavingsAccount 重寫 `fee()`，參數一樣", "overriding"], ["`addInterest()` 和 `addInterest(int)`", "overloading"], ["SavingsAccount 是一種 BankAccount", "is-a，用 extends"], ["Bank 裡有很多 BankAccount", "has-a，用變數或欄位"], ["BankAccount 答應做到 `compareTo`", "implements interface"]]).map(([c, a]) => [c, choose(a, ["overriding", "overloading", "is-a，用 extends", "has-a，用變數或欄位", "implements interface"])])),
    pick("q10-interface", "少了什麼，Dog 不能編譯？", ["少了 constructor", "少了 speak() 的內容", "少了 extends"], 1, "`interface` 只列出**一定要有哪些方法**，沒有內容（abstract）。寫了 `implements` 就是答應全部寫出來。`Comparable` 也是 interface，要你寫 `compareTo`。", "interface Speaker {\n    void speak();\n}\n\npublic class Dog implements Speaker {\n}", [5]),
  ],
});

/** The cheat sheet lives in a ticket so it saves per account and works in live sessions like any problem. */
const cheat: Ticket = {
  id: "SH-CS", slug: "cheatsheet", title: "Unit 1–10 Cheatsheet", xp: 0, noCode: true,
  briefing: "回答問題，把整張填滿。填錯和忘記的，會自動整理成要複習的清單。",
  objectives: [],
  learningGoal: { level: "medium", goal: "Recall every test point of Units 1–10 and collect the weak ones.", techniques: ["recall practice"] },
  blocks: [step("Cheatsheet", "read"), { type: "cheatsheet" }],
  visualizations: [],
  task: { instructions: "", files: [file("Main.java", "public class Main {\n    public static void main(String[] args) { }\n}\n")], mainClass: "Main", testClass: "Main", testLabels: {}, hints: [] },
};

/** One slide per chapter (slides.ts): the short version, with diagrams. */
const slides: Ticket = {
  id: "SH-SL", slug: "slides", title: "懶人包：每章一頁", xp: 0, noCode: true,
  briefing: "每一章的重點、常用寫法和圖。",
  objectives: [],
  learningGoal: { level: "easy", goal: "See each chapter at a glance.", techniques: ["overview"] },
  blocks: [step("懶人包", "read"), { type: "slides" }],
  visualizations: SLIDES.flatMap((s) => s.viz),
  task: cheat.task,
};

export const tickets: Ticket[] = [slides, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, cheat];

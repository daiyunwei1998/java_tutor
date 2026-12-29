import type { FillCell, LessonBlock, SourceFile, Ticket } from "../../types";

/*
 * Sprint 5 = CSJava Unit 1–10 review in five problems (about two hours). Each one goes: write whole methods from a
 * description (no code to copy) → change ONE line, predict what happens and why → read signatures. The class from
 * problem 2 comes back as an ArrayList version (3) and as a parent class (5), so writing gets faster as it goes.
 * Everything is original. coverage.ts lists what every textbook section and Coding Practice exercise maps to.
 */

const r = String.raw;
const step = (title: string, focus: "read" | "code"): LessonBlock => ({ type: "step", title, focus });
const md = (text: string): LessonBlock => ({ type: "markdown", md: text });
const viz = (vizIndex: number, label = ""): LessonBlock => ({ type: "viz-link", vizIndex, label });
/** Turns the options by an amount that depends on the id, so the right one is not always in the same place. */
const turn = (id: string, options: string[], answer: number) => {
  const by = [...id].reduce((n, ch) => n + ch.charCodeAt(0), 0) % options.length;
  return { options: options.map((_, i) => options[(i + by) % options.length]), answer: (answer - by + options.length) % options.length };
};
const pick = (id: string, question: string, options: string[], answer: number, explain: string, code?: string, marks?: number[]): LessonBlock =>
  ({ type: "predict", id, question, ...turn(id, options, answer), explain, code, marks });
/** Change one line of the reference solution; checked by tools/verify-content.mjs. */
const twist = (id: string, where: string, change: [file: string, from: string, to: string, ...also: string[]], run: string, expect: string, options: string[], answer: number, explain: string): LessonBlock =>
  ({ type: "predict", id, question: where.endsWith("，") ? `${where}會怎樣？` : `${where}改成這樣，會怎樣？`, ...turn(id, options, answer), explain, twist: { file: change[0], from: change[1], to: change[2], also: change.slice(3), run, expect } });
const choose = (a: string, opts: string[]): FillCell => ({ a, opts });
const file = (path: string, content: string, readOnly = false): SourceFile => ({ path, content: content.replace(/^\n/, ""), ...(readOnly ? { readOnly } : {}) });

const TYPES = ["int", "double", "String", "boolean", "void", "不能編譯"];
const TWIST_INTRO = "一次只改一行。**先猜，再選，說得出為什麼才算會。** 選完按 **▶ 執行**，直接看兩邊的結果。\n\n變數上面的小字是**跑到那一行時的值**；其他地方，滑過去就會顯示。";

type Spec = Pick<Ticket, "title" | "briefing" | "blocks"> & {
  goal: string; techniques: string[]; main: string; test: string; files: SourceFile[]; labels: Record<string, string>; hints: string[]; visualizations?: Ticket["visualizations"];
};
const problem = (n: number, s: Spec): Ticket => ({
  id: `SP-${n}`, slug: `problem-${n}`, title: s.title, xp: 0, briefing: s.briefing, objectives: [],
  learningGoal: { level: "hard", goal: s.goal, techniques: s.techniques },
  blocks: s.blocks, visualizations: s.visualizations ?? [],
  task: { instructions: s.briefing, files: s.files, mainClass: s.main, testClass: s.test, testLabels: s.labels, hints: s.hints, solution: `SP-${n}` },
});

// ---------- 1: numbers, text, decisions, loops ----------
const p1 = problem(1, {
  title: "文字與數字工具",
  briefing: "七個方法：casting、String、判斷、迴圈全部用到。",
  goal: "Cast at the right moment, slice strings, chain conditions and control loops without a template.",
  techniques: ["casting order", "indexOf + substring", "else-if and De Morgan", "while vs for", "nested loops"],
  main: "TextLab", test: "TextLabTest",
  files: [
    file("TextLab.java", r`
public class TextLab {

    /** 一趟 miles 英里，每加侖跑 mpg 英里，油一加侖 gas 元。有 money 元，最多跑幾趟「完整的」？ */
    public static int trips(int miles, int mpg, double gas, double money) {
        return 0;
    }

    /** 第一個字大寫，其他小寫。fixName("aLEX") 是 "Alex" */
    public static String fixName(String s) {
        return "";
    }

    /**
     * 功課沒寫完，或是「沒人載也不能走路」，回傳 "stay home"。
     * 不然看溫度：低於 30 "freezing"，低於 50 "cold"，低於 90 "nice"，其他 "hot"。
     */
    public static String plan(int temp, boolean homework, boolean ride, boolean walk) {
        return "";
    }

    /** 從 from 往下數到 0，每次減 step，每個數字一行。countdown(10, 3) 是 "10 even\n7 odd\n4 even\n1 odd\n" */
    public static String countdown(int from, int step) {
        return "";
    }

    /** triangle(4) 是 "4444\n333\n22\n1\n" */
    public static String triangle(int n) {
        return "";
    }

    /** 每行少最後一個字，直到沒有字。shrink("tea") 是 "tea\nte\nt\n" */
    public static String shrink(String word) {
        return "";
    }

    /** 把每一個 from 都換成 to。只能用 indexOf 和 substring。 */
    public static String replaceAll(String msg, String from, String to) {
        return "";
    }

    public static void main(String[] args) {
        System.out.println(trips(300, 36, 2.5, 100));
        System.out.println(fixName("aLEX"));
        System.out.println(plan(45, true, false, true));
        System.out.print(countdown(10, 3));
        System.out.print(triangle(4));
        System.out.print(shrink("tea"));
        System.out.println(replaceAll("very very good", "very ", ""));
    }
}
`),
    file("TextLabTest.java", r`
import tutor.Check;

public class TextLabTest {
    static void testTrips() {
        Check.equal(4, TextLab.trips(300, 36, 2.5, 100), "trips(300, 36, 2.5, 100)");
        Check.equal(0, TextLab.trips(300, 36, 2.5, 20), "trips(300, 36, 2.5, 20)");
        Check.equal(5, TextLab.trips(10, 20, 2.0, 5), "trips(10, 20, 2.0, 5)");
    }
    static void testFixName() {
        Check.equal("Alex", TextLab.fixName("aLEX"), "fixName(\"aLEX\")");
        Check.equal("Q", TextLab.fixName("q"), "fixName(\"q\")");
    }
    static void testPlan() {
        Check.equal("stay home", TextLab.plan(70, false, true, true), "plan(70, false, true, true)");
        Check.equal("stay home", TextLab.plan(70, true, false, false), "plan(70, true, false, false)");
        Check.equal("freezing", TextLab.plan(29, true, true, false), "plan(29, true, true, false)");
        Check.equal("cold", TextLab.plan(30, true, false, true), "plan(30, true, false, true)");
        Check.equal("nice", TextLab.plan(50, true, true, true), "plan(50, true, true, true)");
        Check.equal("hot", TextLab.plan(90, true, true, true), "plan(90, true, true, true)");
    }
    static void testCountdown() {
        Check.equal("10 even\n7 odd\n4 even\n1 odd\n", TextLab.countdown(10, 3), "countdown(10, 3)");
        Check.equal("4 even\n2 even\n0 even\n", TextLab.countdown(4, 2), "countdown(4, 2)");
    }
    static void testTriangle() {
        Check.equal("4444\n333\n22\n1\n", TextLab.triangle(4), "triangle(4)");
        Check.equal("1\n", TextLab.triangle(1), "triangle(1)");
    }
    static void testShrink() {
        Check.equal("tea\nte\nt\n", TextLab.shrink("tea"), "shrink(\"tea\")");
        Check.equal("", TextLab.shrink(""), "shrink(\"\")");
    }
    static void testReplaceAll() {
        Check.equal("dog and dog", TextLab.replaceAll("cat and cat", "cat", "dog"), "cat -> dog");
        Check.equal("good", TextLab.replaceAll("very very good", "very ", ""), "remove \"very \"");
        Check.equal("tea", TextLab.replaceAll("tea", "x", "y"), "nothing to replace");
    }
}
`, true),
  ],
  labels: { testTrips: "trips：完整幾趟", testFixName: "fixName", testPlan: "plan：剛好在界線也要對", testCountdown: "countdown：數到 0，標單雙", testTriangle: "triangle", testShrink: "shrink", testReplaceAll: "replaceAll" },
  hints: [
    "trips：先算一趟多少錢。哪一個除法會把小數丟掉？哪一個地方才要丟掉小數？",
    "plan：先處理 stay home，後面就不用再管功課和交通。",
    "triangle：第幾行決定印哪個數字，也決定印幾次。",
    "replaceAll：把字串切成「前面」和「後面」，中間放新的字，再找一次。",
  ],
  visualizations: [{ type: "traversal", title: "巢狀迴圈：外圈走一步，內圈跑一輪", modes: ["row-major", "column-major"], rows: 3, cols: 4 }],
  blocks: [
    step("先寫：數字、文字、判斷", "code"),
    md("寫 `trips`、`fixName`、`plan`。註解說了要什麼，**沒說怎麼寫**。寫完一個就按 **✓ Run tests**。"),
    step("先寫：迴圈", "code"),
    md("寫 `countdown`、`triangle`、`shrink`、`replaceAll`。\n\n動手前先回答：**知道要跑幾次嗎？** 知道用 `for`，只知道何時停用 `while`。"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("sp1-cast-late", "`trips` ", ["TextLab.java", "(double) miles / mpg * gas", "(double) (miles / mpg) * gas"], "System.out.println(TextLab.trips(300, 36, 2.5, 100));", "5",
      ["一樣是 4", "變成 5", "不能編譯"], 1, "括號裡先做 int 除法：300 / 36 變成 8，小數已經丟了，之後再轉也回不來。油錢算少，趟數就多了。"),
    twist("sp1-no-paren", "`trips` ", ["TextLab.java", "(int) (money / cost)", "(int) money / cost"], "System.out.println(TextLab.trips(300, 36, 2.5, 100));", "compile",
      ["一樣", "少一趟", "不能編譯"], 2, "`(int)` 只轉了 `money`。`int` 除以 `double` 還是 `double`，不能當成 `int` 回傳。"),
    twist("sp1-immutable", "`fixName` ", ["TextLab.java", "return s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase();", "s.substring(0, 1).toUpperCase();\n        s.substring(1).toLowerCase();\n        return s;"], "System.out.println(TextLab.fixName(\"aLEX\"));", "aLEX",
      ["Alex", "aLEX", "不能編譯"], 1, "String 從不改自己。兩行都做出了新字串，但沒有人存起來，所以 `s` 還是原來的樣子。"),
    twist("sp1-demorgan", "`plan` ", ["TextLab.java", "!homework || (!ride && !walk)", "!homework || !(ride && walk)"], "System.out.println(TextLab.plan(45, true, false, true));", "stay home",
      ["一樣是 cold", "變成 stay home", "不能編譯"], 1, "`!(ride && walk)` 等於 `!ride || !walk`：只要少一種就不能出門。原本的意思是「兩種都沒有」。"),
    twist("sp1-ifs", "`plan` ", ["TextLab.java", "} else if (temp < 50) {", "}\n        if (temp > 0) {"], "System.out.println(TextLab.plan(95, true, true, true));", "cold",
      ["hot", "cold", "nice"], 1, "95 也大於 0，所以第一個成立的就是它，後面的都不看了。順序和條件決定誰先被選到。"),
    twist("sp1-bound", "`countdown` ", ["TextLab.java", "i >= 0; i -= step", "i > 0; i -= step"], "System.out.print(TextLab.countdown(4, 2));", "4 even\n2 even",
      ["少了 0 那一行", "一樣", "停不下來"], 0, "到 0 時 `0 > 0` 是 `false`，就不進去了。每次都要試剛好在界線上的數字。"),
    twist("sp1-inner", "`triangle` 的內圈", ["TextLab.java", "i <= row; i++", "i <= n; i++"], "System.out.print(TextLab.triangle(3));", "333\n222\n111",
      ["變成方形", "一樣", "只有一行"], 0, "內圈的次數不再跟著外圈的 `row` 變，每一行就一樣長。"),
    twist("sp1-scope", "`shrink` ", ["TextLab.java", "    public static String shrink(String word) {\n        String r = \"\";\n        while (word.length() > 0) {", "    public static String shrink(String word) {\n        while (word.length() > 0) {\n            String r = \"\";"], "System.out.print(TextLab.shrink(\"tea\"));", "compile",
      ["只剩最後一行", "不能編譯", "一樣"], 1, "`r` 宣告在 `while` 的大括號裡，出了大括號就不存在，`return r;` 看不到它。"),
    pick("sp1-forever", "`replaceAll(\"lol\", \"lol\", \"lolol\")` 用「換完再從頭找」的寫法，會怎樣？", ["得到 lolol", "停不下來", "得到 lol"], 1, "新的字裡面還有 `lol`，永遠找得到。要避免，就把處理好的前半段另外存起來，只在後半段繼續找。"),
    step("看 code：型別", "read"),
    {
      type: "fill-table", id: "sp1-types", title: "每一個是什麼型別？", code: "int miles = 300, mpg = 36;\ndouble gas = 2.5;\nString s = \"aLEX\";",
      head: ["code", "型別"],
      rows: ([["miles / mpg", "int"], ["(double) miles / mpg", "double"], ["miles / mpg * gas", "double"], ["(int) (miles * gas)", "int"], ["s.length()", "int"], ["s.substring(0, 1)", "String"], ["s.indexOf(\"L\")", "int"], ["s.equals(\"Alex\")", "boolean"], ["miles + s", "String"], ["int x = miles * gas;", "不能編譯"]]).map(([c, a]) => ["`" + c + "`", choose(a, TYPES)]),
      explain: "看**兩邊**的型別決定結果：都是 `int` 就是 `int`；有一個 `double` 就是 `double`；有一個 String，`+` 就是接起來。",
    },
    {
      type: "fill-table", id: "sp1-eq", title: "=、==、equals 各做什麼？", code: "String a = new String(\"L\");\nString b = new String(\"L\");", marks: [1, 2],
      head: ["code", "在做什麼", "結果"],
      rows: [
        ["`a == b`", choose("問：同一個物件嗎", ["問：同一個物件嗎", "問：內容一樣嗎", "把右邊存進左邊"]), choose("false", ["true", "false"])],
        ["`a.equals(b)`", choose("問：內容一樣嗎", ["問：同一個物件嗎", "問：內容一樣嗎", "把右邊存進左邊"]), choose("true", ["true", "false"])],
        ["`a = b;` 之後，`a == b`", choose("把右邊存進左邊", ["問：同一個物件嗎", "問：內容一樣嗎", "把右邊存進左邊"]), choose("true", ["true", "false"])],
      ],
      explain: "`new` 了兩次就是兩個物件。`a = b` 之後，兩個變數指向同一個。",
    },
    md("巢狀迴圈還不順，就看這個："),
    viz(0),
  ],
});

// ---------- 2: a class that owns an array ----------
const p2 = problem(2, {
  title: "計分板 ScoreBoard",
  briefing: "自己寫一個 class：constructor、array、scope、casting 一次練到。",
  goal: "Write a class whose constructor creates an array, and know which variable every line touches.",
  techniques: ["constructor and this", "new array vs new object", "fields vs local variables", "array traversal", "selection sort"],
  main: "Main", test: "ScoreBoardTest",
  files: [
    file("ScoreBoard.java", r`
public class ScoreBoard {
    private String name;
    private int[] scores;      // 分數放這裡，後面可能有空位
    private int count;         // 真的放了幾個
    private static int made = 0;

    /** 記住名字，準備 size 個空位，並讓 made 多 1。 */
    public ScoreBoard(String name, int size) {
    }

    /** 只給名字時，準備 2 個空位。不要重寫一次上面的程式。 */
    public ScoreBoard(String name) {
    }

    /** 放進下一個空位。滿了就換成兩倍大的陣列，舊分數要保留。 */
    public void add(int score) {
    }

    /** 只算真的放進去的，要有小數。沒有分數時回傳 0。 */
    public double average() {
        return 0;
    }

    /** 四捨五入的平均。用 average()，不要重算。 */
    public int rounded() {
        return 0;
    }

    /** 大於等於 min 的分數總和。 */
    public int sumAbove(int min) {
        return 0;
    }

    /**
     * 從位置 start 開始，每次走 step，把分數接起來，每個後面一個空格。
     * list(0, 2) 是隔一個印；list(getCount() - 1, -1) 是倒著印。
     */
    public String list(int start, int step) {
        return "";
    }

    /** 從位置 from 到最後，最低分在哪個「位置」。 */
    public int lowestIndex(int from) {
        return 0;
    }

    /** 由小排到大。用 lowestIndex。 */
    public void sort() {
    }

    /** 0 到 100 的亂數分數，100 也要有可能。 */
    public static int randomScore() {
        return 0;
    }

    // ----- getter：欄位是 private，外面只能透過這裡「看」 -----
    public String getName() {
        return "";
    }

    public int getCount() {
        return -1;
    }

    /** 全部一共做了幾個計分板。 */
    public static int getMade() {
        return -1;
    }

    // ----- setter：外面想「改」，要先通過檢查 -----
    /** 換名字。name 是 null 或空字串就不改。 */
    public void setName(String name) {
    }

    /** 把第 i 個分數改成 score。位置真的有分數、而且 score 是 0 到 100 才改。有改回傳 true。 */
    public boolean setScore(int i, int score) {
        return false;
    }

    /** 例如 "Amy: 86" */
    public String toString() {
        return "";
    }
}
`),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        ScoreBoard amy = new ScoreBoard("Amy", 2);
        amy.add(90);
        amy.add(85);
        amy.add(84);
        System.out.println(amy);
        System.out.println(amy.average());
        System.out.println(amy.list(0, 1));
        amy.sort();
        System.out.println(amy.list(0, 1));
    }
}
`),
    file("ScoreBoardTest.java", r`
import tutor.Check;

public class ScoreBoardTest {
    static ScoreBoard board(int... s) {
        ScoreBoard b = new ScoreBoard("Amy", 2);
        for (int x : s) b.add(x);
        return b;
    }
    static void testConstructor() {
        int before = ScoreBoard.getMade();
        ScoreBoard b = new ScoreBoard("Amy", 3);
        Check.equal("Amy", b.getName(), "getName()");
        Check.equal(0, b.getCount(), "getCount() of a new board");
        Check.equal(before + 1, ScoreBoard.getMade(), "getMade() after one more board");
    }
    static void testShortConstructor() {
        int before = ScoreBoard.getMade();
        ScoreBoard b = new ScoreBoard("Bo");
        b.add(70);
        Check.equal("Bo", b.getName(), "new ScoreBoard(\"Bo\").getName()");
        Check.equal(1, b.getCount(), "getCount() after one add");
        Check.equal(before + 1, ScoreBoard.getMade(), "getMade() after one more board");
    }
    static void testSetName() {
        ScoreBoard b = new ScoreBoard("Amy", 2);
        b.setName("Bo");
        Check.equal("Bo", b.getName(), "getName() after setName(\"Bo\")");
        b.setName("");
        Check.equal("Bo", b.getName(), "getName() after setName(\"\")");
        b.setName(null);
        Check.equal("Bo", b.getName(), "getName() after setName(null)");
    }
    static void testSetScore() {
        ScoreBoard b = board(90, 85, 84);
        Check.equal(true, b.setScore(1, 100), "setScore(1, 100)");
        Check.equal("90 100 84 ", b.list(0, 1), "scores after setScore(1, 100)");
        Check.equal(false, b.setScore(3, 50), "setScore(3, 50): there is space but no score there");
        Check.equal(false, b.setScore(-1, 50), "setScore(-1, 50)");
        Check.equal(false, b.setScore(0, 101), "setScore(0, 101)");
        Check.equal("90 100 84 ", b.list(0, 1), "scores after three refused changes");
    }
    static void testAdd() {
        ScoreBoard b = board(90, 85, 84, 70, 60);
        Check.equal(5, b.getCount(), "getCount() after 5 adds into 2 spaces");
        ScoreBoard other = board(1);
        Check.equal(5, b.getCount(), "another board must not change this one");
    }
    static void testAverage() {
        Check.equal(86.333, board(90, 85, 84).average(), 0.01, "average of 90, 85, 84");
        Check.equal(90.0, board(90).average(), 0.001, "average of 90 (one empty space left)");
        Check.equal(0.0, board().average(), 0.001, "average with no scores");
    }
    static void testRounded() {
        Check.equal(86, board(90, 85, 84).rounded(), "rounded() of 86.33");
        Check.equal(88, board(90, 85).rounded(), "rounded() of 87.5");
    }
    static void testSumAbove() { Check.equal(175, board(90, 59, 85).sumAbove(60), "sumAbove(60) of 90, 59, 85"); }
    static void testList() {
        ScoreBoard b = board(1, 2, 3, 4, 5);
        Check.equal("1 3 5 ", b.list(0, 2), "list(0, 2)");
        Check.equal("5 4 3 2 1 ", b.list(4, -1), "list(4, -1)");
    }
    static void testLowestIndex() {
        ScoreBoard b = board(60, 90, 70, 80);
        Check.equal(0, b.lowestIndex(0), "lowestIndex(0) of 60, 90, 70, 80");
        Check.equal(2, b.lowestIndex(1), "lowestIndex(1) of 60, 90, 70, 80");
    }
    static void testSort() {
        ScoreBoard b = board(6, 3, 8, 1, 3);
        b.sort();
        Check.equal("1 3 3 6 8 ", b.list(0, 1), "after sort()");
    }
    static void testRandom() {
        boolean zero = false, hundred = false;
        for (int i = 0; i < 20000; i++) {
            int s = ScoreBoard.randomScore();
            Check.isTrue(s >= 0 && s <= 100, "randomScore() gave " + s);
            if (s == 0) zero = true;
            if (s == 100) hundred = true;
        }
        Check.isTrue(zero && hundred, "both 0 and 100 must be possible");
    }
    static void testToString() { Check.equal("Amy: 86", board(90, 85, 84).toString(), "toString()"); }
}
`, true),
  ],
  labels: { testConstructor: "constructor：名字、空位、made", testShortConstructor: "只給名字的 constructor", testSetName: "setName：空的不收", testSetScore: "setScore：先檢查再改", testAdd: "add：滿了會變大", testAverage: "average：有小數，不算空位", testRounded: "rounded", testSumAbove: "sumAbove", testList: "list：隔一個、倒著", testLowestIndex: "lowestIndex：回傳位置", testSort: "sort", testRandom: "randomScore：0 和 100 都要有", testToString: "toString" },
  hints: [
    "constructor：三個欄位各要存什麼？`scores` 要存一個「新的陣列」。",
    "一個 constructor 叫另一個來做事，用 `this(...)`。",
    "add 滿了：做新的 → 一格一格搬 → 讓欄位指向新的。最後才放新分數。",
    "sort：第 i 輪，把 `lowestIndex(i)` 那一格和第 i 格交換。",
  ],
  visualizations: [
    { type: "trace", title: "new 的時候發生什麼事", traceId: "board-new" },
    { type: "trace", title: "多寫一個 int[]，欄位就是 null", traceId: "board-shadow" },
    { type: "array-algo", title: "排序", algorithms: ["selection", "insertion"] },
    { type: "array-algo", title: "找資料", algorithms: ["binary", "find", "max"] },
  ],
  blocks: [
    step("先寫：做得出物件", "code"),
    md("寫兩個 constructor、三個 getter、`add`、`toString`（`toString` 會用到 `rounded`，可以先不管）。\n\n動手前先指出來：**哪些是欄位？哪些是參數？** 欄位跟著物件活著，參數在方法結束就不見。"),
    step("圖解：new", "read"),
    md("寫得出來也看一遍（圖裡把 `ScoreBoard` 簡寫成 `Board`）。每按一次 Next，先說**哪個箭頭會變**。"),
    viz(0),
    md("下面這個只多寫了 `int[]` 三個字："),
    viz(1),
    step("先寫：算", "code"),
    md("寫 `average`、`rounded`、`sumAbove`、`list`，再寫兩個 setter：`setName`、`setScore`。\n\n欄位是 `private`，外面不能直接寫 `amy.name = null`。**setter 就是門口的檢查。**\n\n注意：陣列可能有空位。該跑到 `scores.length` 還是 `count`？"),
    step("先寫：找和排", "code"),
    md("寫 `lowestIndex`、`sort`、`randomScore`。`sort` 只要 5 行左右，因為難的部分 `lowestIndex` 做完了。"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("sp2-shadow", "constructor 裡", ["ScoreBoard.java", "        scores = new int[size];", "        int[] scores = new int[size];", "ScoreBoard.java:add"], "new ScoreBoard(\"Amy\", 2).add(90);", "NullPointerException",
      ["一樣", "第一次 add 就 NullPointerException", "不能編譯"], 1, "多寫 `int[]` 就是宣告一個**新的區域變數**。`new` 出來的陣列給了它，constructor 結束就丟了。欄位 `scores` 還是 `null`。"),
    twist("sp2-this", "constructor 裡", ["ScoreBoard.java", "int size) {\n        this.name = name;", "int size) {\n        name = name;", "ScoreBoard.java:getName"], "System.out.println(new ScoreBoard(\"Amy\", 2).getName());", "null",
      ["印出 Amy", "印出 null", "不能編譯"], 1, "同名時，`name` 指的是最近的那個，也就是參數。參數存給自己，欄位沒有動。"),
    twist("sp2-getter", "`getName` ", ["ScoreBoard.java", "return name;", "System.out.println(name);"], "System.out.println(new ScoreBoard(\"Amy\", 2).getName());", "compile",
      ["印出 `Amy`", "印出兩次 `Amy`", "不能編譯", "印出 `Amy`，再印 `null`"], 2, "簽名說要**交回**一個 `String`，方法裡卻沒有 `return`。`println` 只是給人看，呼叫的人什麼都沒拿到。getter 要用 `return`。"),
    twist("sp2-setter", "`setScore` ", ["ScoreBoard.java", "i < 0 || i >= count", "i < 0 || i >= scores.length"], "ScoreBoard b = new ScoreBoard(\"Amy\", 4); b.add(80); System.out.println(b.setScore(3, 90) + \" \" + b.list(0, 1));", "true 80",
      ["印出 `false 80`", "印出 `true 80`", "印出 `true 80 90`", "ArrayIndexOutOfBoundsException"], 1, "第 3 格**有空位但沒有分數**。檢查寫錯，setter 說「改好了」，可是 `list` 只看前 `count` 個，根本看不到。setter 的檢查要對著「真的有的資料」。"),
    twist("sp2-forget", "`add` 裡，把這行刪掉，", ["ScoreBoard.java", "            scores = bigger;\n", ""], "ScoreBoard b = new ScoreBoard(\"Amy\", 1); b.add(90); b.add(85);", "ArrayIndexOutOfBoundsException",
      ["一樣", "越界", "舊分數不見"], 1, "做好了大陣列，但欄位還是指向舊的小陣列。`bigger` 在大括號結束就消失了，所以第二個分數沒有地方放。"),
    twist("sp2-scope", "`add` 裡", ["ScoreBoard.java", "            scores = bigger;\n        }", "        }\n        scores = bigger;"], "ScoreBoard b = new ScoreBoard(\"Amy\", 1); b.add(90); b.add(85); System.out.println(b.list(0, 1));", "compile",
      ["一樣", "每次都變大", "不能編譯"], 2, "`bigger` 宣告在 `if` 的大括號裡，出去就不存在。"),
    twist("sp2-sum-scope", "`average` 裡，把 `sum` 搬進迴圈，", ["ScoreBoard.java", "            return 0;\n        }\n        int sum = 0;\n        for (int i = 0; i < count; i++) {", "            return 0;\n        }\n        for (int i = 0; i < count; i++) {\n            int sum = 0;"], "ScoreBoard b = new ScoreBoard(\"Amy\", 1); b.add(90); b.add(85); System.out.println(b.average());", "compile",
      ["只算到最後一個分數", "不能編譯", "一樣"], 1, "`return` 那行在迴圈外面，看不到迴圈裡的 `sum`。"),
    twist("sp2-cast", "`average` ", ["ScoreBoard.java", "(double) sum / count", "sum / count"], "ScoreBoard b = new ScoreBoard(\"Amy\", 3); b.add(90); b.add(85); b.add(84); System.out.println(b.average());", "86.0",
      ["86.33…", "86.0", "不能編譯"], 1, "先做 int 除法得到 86，回傳時才變成 86.0。能編譯，但答案是錯的，這種最難發現。"),
    twist("sp2-length", "`average` 的除法", ["ScoreBoard.java", "        return (double) sum / count;", "        return (double) sum / scores.length;"], "ScoreBoard b = new ScoreBoard(\"Amy\", 4); b.add(80); b.add(80); System.out.println(b.average());", "40.0",
      ["80.0", "40.0", "越界"], 1, "`scores.length` 是**格子**數，`count` 才是放了幾個。兩個空位也被算進去了。"),
    twist("sp2-min", "`lowestIndex` ", ["ScoreBoard.java", "        int low = from;", "        int low = 0;", "ScoreBoard.java:sort"], "ScoreBoard b = new ScoreBoard(\"Amy\", 3); b.add(1); b.add(3); b.add(2); b.sort(); System.out.println(b.list(0, 1));", "3 1 2",
      ["一樣", "排錯了", "停不下來"], 1, "第 0 格已經排好了，卻一直被拿來當最低。應該從 `from` 開始比。"),
    twist("sp2-swap", "`sort` 裡", ["ScoreBoard.java", "            scores[low] = temp;", "            scores[low] = scores[i];"], "ScoreBoard b = new ScoreBoard(\"Amy\", 2); b.add(6); b.add(1); b.sort(); System.out.println(b.list(0, 1));", "1 1",
      ["1 6", "1 1", "6 1"], 1, "`scores[i]` 上一行已經被蓋掉了，舊的值只剩 `temp` 記得。"),
    twist("sp2-static", "這個欄位", ["ScoreBoard.java", "    private int count;", "    private static int count;", "ScoreBoard.java:add"], "ScoreBoard a = new ScoreBoard(\"A\", 5); ScoreBoard b = new ScoreBoard(\"B\", 5); a.add(9); a.add(9); b.add(1); System.out.println(a.getCount());", "3",
      ["2", "3", "不能編譯"], 1, "`static` 是全部共用一份。`b` 加分數時，`a` 的 `count` 也跟著變。每個板子自己的東西不能用 `static`。"),
    pick("sp2-arr-obj", "標記的這行會怎樣？", ["加進第一個板子", "NullPointerException", "越界"], 1, "`new ScoreBoard[3]` 只做了 3 個**格子**，裡面 0 個板子，每格都是 `null`。要先 `all[0] = new ScoreBoard(\"Amy\", 2);`。", "ScoreBoard[] all = new ScoreBoard[3];\nall[0].add(90);", [2]),
    pick("sp2-alias", "印出多少？", ["1", "2"], 1, "沒有 `new`，所以只有一個板子，`a` 和 `b` 都指向它。", "ScoreBoard a = new ScoreBoard(\"Amy\", 2);\nScoreBoard b = a;\na.add(90);\nb.add(80);\nSystem.out.println(a.getCount());", [2, 5]),
    step("看 code：這個名字是誰", "read"),
    {
      type: "fill-table", id: "sp2-who", title: "標記的名字，是哪一種變數？活多久？",
      code: "public void add(int score) {\n    if (count == scores.length) {\n        int[] bigger = new int[scores.length * 2];\n        for (int i = 0; i < count; i++) { ... }\n        scores = bigger;\n    }\n}\nprivate static int made = 0;",
      head: ["名字", "哪一種", "活到什麼時候"],
      rows: ([["scores", "欄位", "物件還在就在"], ["score", "參數", "方法結束"], ["bigger", "區域變數", "if 的大括號結束"], ["i", "區域變數", "for 結束"], ["made", "static 變數", "全部物件共用，一直都在"]]).map(([n, k, l]) => ["`" + n + "`", choose(k, ["欄位", "參數", "區域變數", "static 變數"]), choose(l, ["物件還在就在", "方法結束", "if 的大括號結束", "for 結束", "全部物件共用，一直都在"])]),
      explain: "找「宣告在哪個大括號裡」，就知道活多久。",
    },
    {
      type: "fill-table", id: "sp2-sig", title: "收什麼？回傳什麼？", code: "ScoreBoard b = new ScoreBoard(\"Amy\", 2);",
      head: ["呼叫", "收什麼型別", "回傳型別"],
      rows: ([["new ScoreBoard(\"Bo\")", "String", "ScoreBoard"], ["b.add(90)", "int", "void"], ["b.average()", "沒有", "double"], ["b.list(0, 2)", "int, int", "String"], ["b.lowestIndex(1)", "int", "int"], ["ScoreBoard.getMade()", "沒有", "int"]]).map(([c, i, o]) => ["`" + c + "`", choose(i, ["沒有", "int", "int, int", "String", "String, int"]), choose(o, ["int", "double", "String", "void", "ScoreBoard"])]),
    },
    step("圖解：排序和搜尋", "read"),
    md("先猜下一步長怎樣，再按。**一直問：哪一段已經確定了？**"),
    viz(2),
    {
      type: "fill-table", id: "sp2-rounds", title: "從 6, 3, 8, 1 開始，這是誰？", head: ["第 1 輪結束後", "哪一種排序"],
      rows: [["1, 3, 8, 6", choose("選擇", ["選擇", "插入"])], ["3, 6, 8, 1", choose("插入", ["選擇", "插入"])]],
      explain: "選擇排序先把**最小的**換到前面。插入排序只把下一個（3）插進左邊排好的部分。",
    },
    viz(3),
    pick("sp2-binary", "為什麼 binary search 一定要先排好？", ["不然會越界", "不然不知道該丟掉哪一半", "不然數字會重複"], 1, "中間太小就丟掉左邊。這只有在左邊都更小的時候才對。"),
  ],
});

// ---------- 3: the same job with an ArrayList ----------
const p3 = problem(3, {
  title: "同一件事，改用 ArrayList",
  briefing: "分數會一直加、一直刪。同樣的想法，換一種容器。",
  goal: "Translate array code to ArrayList code and delete, insert and replace without losing elements.",
  techniques: ["add / get / set / remove", "removing in a loop", "Integer vs int", "for vs for-each"],
  main: "Main", test: "ScoreListTest",
  files: [
    file("ScoreList.java", r`
import java.util.ArrayList;

public class ScoreList {
    private ArrayList<Integer> scores;

    /** 把陣列裡的分數全部放進清單。 */
    public ScoreList(int[] start) {
    }

    /** 刪掉所有低於 min 的分數，回傳刪了幾個。 */
    public int removeBelow(int min) {
        return 0;
    }

    /** 第一個搬到最後面。[1, 2, 3] 變成 [2, 3, 1]。空的就不用動。 */
    public void rotate() {
    }

    /** 最低分搬到最前面，其他順序不變。[5, 1, 3] 變成 [1, 5, 3]。空的就不用動。 */
    public void lowestToFront() {
    }

    /** 把第一個 oldScore 換成 newScore。有換到回傳 true，找不到回傳 false。 */
    public boolean replace(int oldScore, int newScore) {
        return false;
    }

    /** 清單已經由小到大。把 score 插進正確的位置，插完還是由小到大。 */
    public void insertSorted(int score) {
    }

    /** 回傳一個「新的」清單，順序相反。原本的不能變。 */
    public ArrayList<Integer> backwards() {
        return null;
    }

    public String toString() { return "" + scores; }
}
`),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        ScoreList s = new ScoreList(new int[]{70, 40, 30, 90});
        System.out.println(s.removeBelow(60) + " removed: " + s);
        s.insertSorted(80);
        System.out.println(s);
        System.out.println(s.backwards());
    }
}
`),
    file("ScoreListTest.java", r`
import tutor.Check;

public class ScoreListTest {
    static ScoreList of(int... s) { return new ScoreList(s); }

    static void testConstructor() { Check.equal("[70, 40, 90]", of(70, 40, 90).toString(), "new ScoreList({70, 40, 90})"); }
    static void testRemoveBelow() {
        ScoreList s = of(70, 40, 30, 90, 10);
        Check.equal(3, s.removeBelow(60), "removeBelow(60) returns");
        Check.equal("[70, 90]", s.toString(), "after removeBelow(60) on 70, 40, 30, 90, 10");
    }
    static void testRotate() {
        ScoreList s = of(1, 2, 3);
        s.rotate();
        Check.equal("[2, 3, 1]", s.toString(), "after rotate()");
        ScoreList e = of();
        e.rotate();
        Check.equal("[]", e.toString(), "rotate() on an empty list");
    }
    static void testLowest() {
        ScoreList s = of(5, 1, 3);
        s.lowestToFront();
        Check.equal("[1, 5, 3]", s.toString(), "after lowestToFront() on 5, 1, 3");
        ScoreList e = of();
        e.lowestToFront();
        Check.equal("[]", e.toString(), "lowestToFront() on an empty list");
    }
    static void testReplace() {
        ScoreList s = of(1000, 2000, 2000);
        Check.isTrue(s.replace(2000, 5), "replace(2000, 5) should be true");
        Check.equal("[1000, 5, 2000]", s.toString(), "after replace(2000, 5)");
        Check.isTrue(!s.replace(7, 8), "replace(7, 8) should be false");
    }
    static void testInsertSorted() {
        ScoreList s = of(10, 30);
        s.insertSorted(20);
        s.insertSorted(5);
        s.insertSorted(40);
        Check.equal("[5, 10, 20, 30, 40]", s.toString(), "after inserting 20, 5, 40 into 10, 30");
    }
    static void testBackwards() {
        ScoreList s = of(1, 2, 3);
        Check.equal("[3, 2, 1]", "" + s.backwards(), "backwards()");
        Check.equal("[1, 2, 3]", s.toString(), "the original after backwards()");
    }
}
`, true),
  ],
  labels: { testConstructor: "constructor：陣列變清單", testRemoveBelow: "removeBelow：連在一起也要刪乾淨", testRotate: "rotate", testLowest: "lowestToFront", testReplace: "replace：大數字也要對", testInsertSorted: "insertSorted：最前、中間、最後", testBackwards: "backwards：原本的不變" },
  hints: [
    "constructor：欄位現在是 null。要先有清單，才能 add。",
    "removeBelow：刪掉一個後，後面的往前補。從哪一邊走才不會漏？",
    "`remove(位置)` 會把刪掉的東西還給你，可以直接拿去 `add`。",
    "insertSorted：一直往後走，直到遇到不比它小的，或走到底。",
  ],
  visualizations: [
    { type: "array-list", title: "ArrayList：按一個方法，看清單怎麼變" },
    { type: "array-algo", title: "邊走邊刪", algorithms: ["remove-forward", "remove-backward"] },
  ],
  blocks: [
    step("先寫：放進去、刪掉", "code"),
    md("寫 constructor、`removeBelow`、`rotate`、`lowestToFront`。\n\n先想：和上一題的 array 比，**哪些步驟不見了？**（不用自己變大、不用 `count`）"),
    step("圖解（卡住再看）", "read"),
    md("看三件事：**收什麼、回傳什麼、後面的有沒有移動**。"),
    viz(0),
    viz(1),
    step("先寫：找、換、插", "code"),
    md("寫 `replace`、`insertSorted`、`backwards`。"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("sp3-no-new", "constructor 裡，把這行刪掉，", ["ScoreList.java", "    public ScoreList(int[] start) {\n        scores = new ArrayList<Integer>();\n", "    public ScoreList(int[] start) {\n"], "new ScoreList(new int[]{1});", "NullPointerException",
      ["一樣", "NullPointerException", "不能編譯"], 1, "欄位只是一個變數，裡面是 `null`，沒有清單可以 `add`。和上一題的陣列是同一件事。"),
    twist("sp3-forward", "`removeBelow` 改成從前面走，", ["ScoreList.java", "int i = scores.size() - 1; i >= 0; i--", "int i = 0; i < scores.size(); i++"], "ScoreList s = new ScoreList(new int[]{70, 40, 30, 90}); s.removeBelow(60); System.out.println(s);", "[70, 30, 90]",
      ["[70, 90]", "[70, 30, 90]", "越界"], 1, "刪掉 40 後，30 補到同一個位置，但 `i` 又加 1，剛好跳過它。"),
    twist("sp3-eq", "`replace` 裡", ["ScoreList.java", "scores.get(i).equals(oldScore)", "scores.get(i) == Integer.valueOf(oldScore)"], "System.out.println(new ScoreList(new int[]{2000}).replace(2000, 5));", "false",
      ["true", "false", "不能編譯"], 1, "`Integer` 是物件，`==` 問的是同一個物件嗎。內容一樣也可能是 `false`，要用 `equals`。"),
    twist("sp3-set-add", "`replace` 裡", ["ScoreList.java", "scores.set(i, newScore);", "scores.add(i, newScore);"], "ScoreList s = new ScoreList(new int[]{1, 2}); s.replace(2, 9); System.out.println(s);", "[1, 9, 2]",
      ["[1, 9]", "[1, 9, 2]", "[1, 2, 9]"], 1, "`set` 是換掉，數量不變。`add(位置, 東西)` 是插進去，後面的往後移。"),
    twist("sp3-order", "`insertSorted` 的條件交換順序，", ["ScoreList.java", "i < scores.size() && scores.get(i) < score", "scores.get(i) < score && i < scores.size()"], "new ScoreList(new int[]{10}).insertSorted(40);", "IndexOutOfBoundsException",
      ["一樣", "插到最後時越界", "停不下來"], 1, "`&&` 從左邊先看。先問 `i` 還在範圍裡，才可以 `get(i)`。"),
    twist("sp3-each", "`backwards` 裡", ["ScoreList.java", "            r.add(0, s);", "            r.add(s);"], "System.out.println(new ScoreList(new int[]{1, 2, 3}).backwards());", "[1, 2, 3]",
      ["[3, 2, 1]", "[1, 2, 3]", "[3, 3, 3]"], 1, "每次都放最前面才會反過來。放最後面，順序不變。"),
    twist("sp3-int", "欄位", ["ScoreList.java", "    private ArrayList<Integer> scores;", "    private ArrayList<int> scores;", "ScoreList.java:ScoreList"], "System.out.println(new ScoreList(new int[]{70, 40}));", "compile",
      ["一樣", "不能編譯"], 1, "`<>` 裡只能放 class。`int` 要寫成 `Integer`。"),
    step("看 code：signature", "read"),
    {
      type: "fill-table", id: "sp3-sig", title: "每一行都從 [Amy, Bo, Cy] 重新開始", code: "ArrayList<String> names;   // [Amy, Bo, Cy]",
      head: ["呼叫", "收什麼型別", "回傳型別", "數量"],
      rows: ([["names.add(\"Di\")", "String", "boolean", "多 1"], ["names.add(1, \"Di\")", "int, String", "void", "多 1"], ["names.set(1, \"Di\")", "int, String", "String", "不變"], ["names.get(1)", "int", "String", "不變"], ["names.remove(1)", "int", "String", "少 1"], ["names.remove(\"Bo\")", "Object", "boolean", "少 1"], ["names.size()", "沒有", "int", "不變"]]).map(([c, i, o, n]) => ["`" + c + "`", choose(i, ["沒有", "int", i === "Object" ? "Object" : "String", "int, String"]), choose(o, ["int", "String", "boolean", "void"]), choose(n, ["多 1", "不變", "少 1"])]),
      explain: "`remove` 有兩個版本：給 `int` 是**位置**，回傳被刪的東西；給物件是**內容**，回傳有沒有刪到。這就是 overloading。",
    },
    {
      type: "fill-table", id: "sp3-pair", title: "同一件事，兩種寫法", head: ["我想要", "array：a", "ArrayList：list"],
      rows: ([["知道有幾個", "a.length", "list.size()", ["a.length", "a.length()", "a.size()"], ["list.length", "list.length()", "list.size()"]], ["看位置 i", "a[i]", "list.get(i)", ["a[i]", "a.get(i)", "a(i)"], ["list[i]", "list.get(i)", "list.set(i)"]], ["位置 i 換成 x", "a[i] = x", "list.set(i, x)", ["a[i] = x", "a.set(i, x)", "a[i] == x"], ["list[i] = x", "list.set(i, x)", "list.add(i, x)"]], ["多放一個 x", "要換更大的陣列", "list.add(x)", ["a.add(x)", "要換更大的陣列", "a[a.length] = x"], ["list.add(x)", "list.set(x)", "list[x]"]]] as [string, string, string, string[], string[]][]).map(([w, a, l, ao, lo]) => [w, choose(a, ao), choose(l, lo)]),
    },
  ],
});

// ---------- 4: 2D ----------
const p4 = problem(4, {
  title: "座位表 Seats",
  briefing: "2D array 放 String：空位是 null，找人、換名字、整排整欄。",
  goal: "Traverse by row, by column and diagonally, and compare objects that may be null.",
  techniques: ["new String[r][c]", "nested traversal", "null-safe equals", "row vs column"],
  main: "Main", test: "SeatsTest",
  files: [
    file("Seats.java", r`
public class Seats {
    private String[][] seats;   // null 是空位

    /** rows 列、cols 欄，全部是空位。 */
    public Seats(int rows, int cols) {
    }

    /** 直接用排好的座位表。 */
    public Seats(String[][] start) {
        seats = start;
    }

    /** 坐到第一個空位（一列一列找）。坐到回傳 true，全滿回傳 false。 */
    public boolean sit(String name) {
        return false;
    }

    /** 坐在哪裡？例如 "1,2"。找不到回傳 "none"。 */
    public String find(String name) {
        return "";
    }

    /** 第 col 欄坐了幾個人。 */
    public int inColumn(int col) {
        return 0;
    }

    /** 哪一列坐最多人？一樣多就選前面的。 */
    public int fullestRow() {
        return 0;
    }

    /** 每一個 oldName 都換成 newName，回傳換了幾個。 */
    public int rename(String oldName, String newName) {
        return 0;
    }

    /** 對角線（左上往右下）上最長的名字。都是空位就回傳 ""。列和欄可能不一樣多。 */
    public String longestOnDiagonal() {
        return "";
    }
}
`),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        Seats s = new Seats(2, 3);
        s.sit("Amy");
        s.sit("Bo");
        s.sit("Cy");
        s.sit("Di");
        System.out.println(s.find("Di"));
        System.out.println(s.inColumn(0) + " in column 0");
        System.out.println("fullest row: " + s.fullestRow());
    }
}
`),
    file("SeatsTest.java", r`
import tutor.Check;

public class SeatsTest {
    static String[][] table() {
        return new String[][]{{"Amy", null, "Bo"}, {"Cy", "Di", "Bo"}};
    }
    static void testNew() {
        Seats s = new Seats(1, 2);
        Check.isTrue(s.sit("Amy") && s.sit("Bo"), "two people fit in 1 x 2");
        Check.isTrue(!s.sit("Cy"), "a third person does not fit");
    }
    static void testSit() {
        Seats s = new Seats(table());
        s.sit("Eve");
        Check.equal("0,1", s.find("Eve"), "Eve takes the first empty seat");
    }
    static void testFind() {
        Seats s = new Seats(table());
        Check.equal("1,1", s.find(new String("Di")), "find(\"Di\")");
        Check.equal("none", s.find("Zoe"), "find(\"Zoe\")");
    }
    static void testColumn() {
        Seats s = new Seats(table());
        Check.equal(1, s.inColumn(1), "inColumn(1)");
        Check.equal(2, s.inColumn(2), "inColumn(2)");
    }
    static void testFullest() {
        Check.equal(1, new Seats(table()).fullestRow(), "fullestRow()");
        Check.equal(0, new Seats(new String[][]{{"A", "B"}, {"C", "D"}}).fullestRow(), "fullestRow() on a tie");
    }
    static void testRename() {
        String[][] t = table();
        Check.equal(2, new Seats(t).rename(new String("Bo"), "Bob"), "rename(\"Bo\", \"Bob\") returns");
        Check.equal("Bob", t[1][2], "seat 1,2 after rename");
    }
    static void testDiagonal() {
        Check.equal("Amy", new Seats(table()).longestOnDiagonal(), "longestOnDiagonal()");
        Check.equal("", new Seats(3, 2).longestOnDiagonal(), "longestOnDiagonal() on 3 x 2 empty seats");
    }
}
`, true),
  ],
  labels: { testNew: "new Seats(列, 欄)", testSit: "sit：第一個空位", testFind: "find：遇到空位不能壞", testColumn: "inColumn：只有列在動", testFullest: "fullestRow：一樣多選前面", testRename: "rename", testDiagonal: "longestOnDiagonal" },
  hints: ["`seats.length` 是幾列，`seats[0].length` 是幾欄。", "格子可能是 null。讓「一定不是 null」的那個去呼叫 `equals`。", "fullestRow：每一列都要重新從 0 開始數。", "對角線的列和欄是同一個數字，所以一層迴圈就夠。"],
  visualizations: [
    { type: "traversal", title: "一列一列，還是一欄一欄？", modes: ["row-major", "column-major", "enhanced-for"], rows: 2, cols: 3 },
    { type: "matrix-algo", title: "列、欄、對角線", algorithms: ["row-sum", "column-sum", "main-diagonal"] },
  ],
  blocks: [
    step("先寫：坐下、找人", "code"),
    md("寫 constructor、`sit`、`find`。\n\n先回答：`new String[2][3]` 做好了，**裡面有幾個名字？**"),
    step("圖解（卡住再看）", "read"),
    md("只看一件事：**哪一個變數在動？**"),
    viz(0),
    viz(1),
    step("先寫：一欄、一列、對角線", "code"),
    md("寫 `inColumn`、`fullestRow`、`rename`、`longestOnDiagonal`。"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("sp4-null", "`find` 裡", ["Seats.java", "                if (name.equals(seats[r][c])) {", "                if (seats[r][c].equals(name)) {"], "Seats s = new Seats(1, 2); System.out.println(s.find(\"Amy\"));", "NullPointerException",
      ["印出 none", "NullPointerException", "不能編譯"], 1, "空位是 `null`，不能叫 `null` 去做 `equals`。讓一定有值的 `name` 站在點的左邊。"),
    twist("sp4-bounds", "`rename` 的兩個迴圈範圍對調，", ["Seats.java", "        int changed = 0;\n        for (int r = 0; r < seats.length; r++) {\n            for (int c = 0; c < seats[0].length; c++) {", "        int changed = 0;\n        for (int r = 0; r < seats[0].length; r++) {\n            for (int c = 0; c < seats.length; c++) {"], "new Seats(2, 3).rename(\"A\", \"B\");", "ArrayIndexOutOfBoundsException",
      ["一樣", "越界", "一欄一欄走"], 1, "`r` 會跑到 2，但只有 2 列（位置 0、1）。要一欄一欄走，是把**迴圈**對調，不是把範圍對調。"),
    twist("sp4-reset", "`fullestRow` 裡，把 `count` 搬到迴圈前面，", ["Seats.java", "        int most = -1;\n        for (int r = 0; r < seats.length; r++) {\n            int count = 0;", "        int most = -1;\n        int count = 0;\n        for (int r = 0; r < seats.length; r++) {"], "System.out.println(new Seats(new String[][]{{\"A\", \"B\"}, {\"C\", null}}).fullestRow());", "1",
      ["0", "1", "不能編譯"], 1, "沒有歸零，第 1 列就從 2 繼續數到 3，看起來比較多。變數宣告在哪裡，決定它什麼時候重新開始。"),
    twist("sp4-return", "`sit` 裡，", ["Seats.java", "                    return true;\n                }\n            }\n        }\n        return false;\n    }\n\n    public String find", "                    return true;\n                }\n                return false;\n            }\n        }\n        return false;\n    }\n\n    public String find"], "Seats s = new Seats(1, 2); System.out.println(s.sit(\"A\") + \" \" + s.sit(\"B\"));", "true false",
      ["true true", "true false", "不能編譯"], 1, "看第一格就下結論了。要全部看完，才能說「沒有空位」。"),
    twist("sp4-each", "`fullestRow` 的內圈，", ["Seats.java", "            for (String s : seats[r]) {", "            for (String s : seats) {"], "System.out.println(new Seats(new String[][]{{\"A\", null}, {\"B\", \"C\"}}).fullestRow());", "compile",
      ["一樣", "不能編譯"], 1, "`seats` 裡面裝的是一列一列，也就是 `String[]`，不是 `String`。"),
    step("看 code：型別", "read"),
    {
      type: "fill-table", id: "sp4-types", title: "每拿掉一組 []，型別就變一次", code: "String[][] seats = new String[2][3];",
      head: ["code", "型別", "現在是"],
      rows: ([["seats", "String[][]", "2 列"], ["seats[1]", "String[]", "3 個格子"], ["seats[1][2]", "String", "null"], ["seats.length", "int", "2 列"], ["seats[0].length", "int", "3 個格子"]]).map(([c, t, v]) => ["`" + c + "`", choose(t, ["String[][]", "String[]", "String", "int"]), choose(v, ["2 列", "3 個格子", "null"])]),
      explain: "`seats` 是「裝列的陣列」。做好的時候只有格子，沒有名字。",
    },
  ],
});

// ---------- 5: inheritance ----------
const SCOREBOARD_5 = r`
public class ScoreBoard implements Comparable<ScoreBoard> {
    private String name;
    private int[] scores;
    private int count;
    private static int made = 0;

    public ScoreBoard(String name, int size) {
        this.name = name;
        scores = new int[size];
        count = 0;
        made++;
    }

    public ScoreBoard(String name) {
        this(name, 2);
    }

    public void add(int score) {
        if (count == scores.length) {
            int[] bigger = new int[scores.length * 2];
            for (int i = 0; i < count; i++) {
                bigger[i] = scores[i];
            }
            scores = bigger;
        }
        scores[count] = score;
        count++;
    }

    public double average() {
        if (count == 0) {
            return 0;
        }
        int sum = 0;
        for (int i = 0; i < count; i++) {
            sum += scores[i];
        }
        return (double) sum / count;
    }

    public int rounded() {
        return (int) (average() + 0.5);
    }

    public int lowestIndex(int from) {
        int low = from;
        for (int i = from + 1; i < count; i++) {
            if (scores[i] < scores[low]) {
                low = i;
            }
        }
        return low;
    }

    public int lowest() { return scores[lowestIndex(0)]; }

    public String getName() { return name; }
    public int getCount() { return count; }
    public static int getMade() { return made; }

    public String toString() { return name + ": " + rounded(); }

    /** 名字一樣，而且 rounded() 一樣，就算相等。 */
    @Override
    public boolean equals(Object o) {
        if (!(o instanceof ScoreBoard)) {      // 不是計分板，就不用比了
            return false;
        }
        // TODO：把 o 當成 ScoreBoard 來看，再比
        return this == o;
    }

    /** 自己的 rounded() 比較低：負數。一樣：0。比較高：正數。 */
    public int compareTo(ScoreBoard other) {
        return 0;
    }
}
`;
const p5 = problem(5, {
  title: "BestOf：去掉最低分",
  briefing: "BestOf 是一種 ScoreBoard。只寫不一樣的地方，再讓兩種板子一起比賽。",
  goal: "Extend your own class, and explain which version of a method runs and why.",
  techniques: ["extends and super", "overriding vs overloading", "private in the parent", "polymorphism", "equals and compareTo"],
  main: "Contest", test: "BestOfTest",
  files: [
    file("BestOf.java", r`
/** 去掉一個最低分再平均，最後加上 bonus。 */
public class BestOf extends ScoreBoard {
    private int bonus;

    public BestOf(String name, int size, int bonus) {
        super("", 1);   // TODO：這行要改
    }

    /** 只給名字：2 個空位，bonus 是 0。 */
    public BestOf(String name) {
        this(name, 2, 0);
    }

    /** 同一個分數加 times 次。用原本的 add。 */
    public void add(int score, int times) {
    }

    /** 覆寫 average()：不到 2 個分數時，不去掉最低分，但還是要加 bonus。 */

    /** 覆寫 toString()：例如 "Bo: 90 (best)"。前半段用父類別的，不要重寫。 */

}
`),
    file("ScoreBoard.java", SCOREBOARD_5),
    file("Contest.java", r`
import java.util.ArrayList;

public class Contest {

    /** rounded() 最高的板子。一樣高就選前面的。用 compareTo。 */
    public static ScoreBoard winner(ArrayList<ScoreBoard> all) {
        return null;
    }

    /** 裡面有幾個是 BestOf。 */
    public static int countBestOf(ArrayList<ScoreBoard> all) {
        return 0;
    }

    public static void main(String[] args) {
        ArrayList<ScoreBoard> all = new ArrayList<ScoreBoard>();
        ScoreBoard amy = new ScoreBoard("Amy", 2);
        BestOf bo = new BestOf("Bo", 2, 0);
        amy.add(90);
        amy.add(60);
        bo.add(90);
        bo.add(60);
        all.add(amy);
        all.add(bo);
        for (ScoreBoard b : all) {
            System.out.println(b);
        }
    }
}
`),
    file("BestOfTest.java", r`
import java.util.ArrayList;
import tutor.Check;

public class BestOfTest {
    static ScoreBoard fill(ScoreBoard b, int... s) {
        for (int x : s) b.add(x);
        return b;
    }
    static void testConstructor() {
        Check.equal("Bo", new BestOf("Bo", 2, 5).getName(), "getName()");
        Check.equal("Cy", new BestOf("Cy").getName(), "new BestOf(\"Cy\").getName()");
    }
    static void testAddTimes() {
        BestOf b = new BestOf("Bo", 2, 0);
        b.add(80, 3);
        b.add(70);
        Check.equal(4, b.getCount(), "getCount() after add(80, 3) and add(70)");
    }
    static void testAverage() {
        Check.equal(87.5, fill(new BestOf("Bo", 2, 0), 90, 60, 85).average(), 0.001, "average of 90, 60, 85 without the lowest");
        Check.equal(92.5, fill(new BestOf("Bo", 2, 5), 90, 60, 85).average(), 0.001, "the same with bonus 5");
        Check.equal(75.0, fill(new BestOf("Bo", 2, 5), 70).average(), 0.001, "only one score, bonus 5");
    }
    static void testToString() { Check.equal("Bo: 88 (best)", fill(new BestOf("Bo", 2, 0), 90, 60, 85).toString(), "toString()"); }
    static void testEquals() {
        Object a = fill(new ScoreBoard("Amy", 2), 90);
        Check.isTrue(a.equals(fill(new ScoreBoard(new String("Amy"), 5), 80, 100)), "same name, same rounded() should be equal");
        Check.isTrue(!a.equals(fill(new ScoreBoard("Amy", 2), 50)), "different rounded() should not be equal");
        Check.isTrue(!a.equals("Amy: 90"), "a ScoreBoard never equals a String");
        ArrayList<ScoreBoard> list = new ArrayList<ScoreBoard>();
        list.add(fill(new ScoreBoard("Amy", 2), 90));
        Check.isTrue(list.contains(a), "ArrayList.contains uses your equals");
    }
    static void testCompareTo() {
        ScoreBoard low = fill(new ScoreBoard("A", 2), 50);
        ScoreBoard high = fill(new ScoreBoard("B", 2), 90);
        Check.isTrue(low.compareTo(high) < 0, "50 compared to 90 should be negative");
        Check.isTrue(high.compareTo(low) > 0, "90 compared to 50 should be positive");
        Check.equal(0, low.compareTo(fill(new ScoreBoard("C", 2), 50)), "50 compared to 50");
    }
    static ArrayList<ScoreBoard> all() {
        ArrayList<ScoreBoard> all = new ArrayList<ScoreBoard>();
        all.add(fill(new ScoreBoard("Amy", 2), 90, 60));
        all.add(fill(new BestOf("Bo", 2, 0), 90, 60));
        all.add(fill(new ScoreBoard("Cy", 2), 90));
        return all;
    }
    static void testWinner() { Check.equal("Bo", Contest.winner(all()).getName(), "winner of Amy 75, Bo 90 (best), Cy 90"); }
    static void testCount() { Check.equal(1, Contest.countBestOf(all()), "countBestOf"); }
}
`, true),
  ],
  labels: { testConstructor: "BestOf 的 constructor", testAddTimes: "add(score, times)", testAverage: "average：去掉最低分、加 bonus", testToString: "toString：接在父類別後面", testEquals: "equals：清單的 contains 也會用到", testCompareTo: "compareTo", testWinner: "winner：兩種板子一起比", testCount: "countBestOf" },
  hints: [
    "`name` 在父類別是 private，子類別不能自己設定。誰可以幫你設定？",
    "覆寫時 signature 要完全一樣：`public double average()`。上面加 `@Override`，寫錯 Java 會告訴你。",
    "去掉最低分的總和 = 父類別的平均 × 個數 − 最低分。用 `super.average()`、`getCount()`、`lowest()`。",
    "equals 的第二步是 `ScoreBoard other = (ScoreBoard) o;`",
  ],
  visualizations: [{ type: "trace", title: "rounded() 會用到誰的 average()？", traceId: "best-of" }],
  blocks: [
    step("先寫：BestOf", "code"),
    md("寫 `BestOf` 的 constructor、`add(int, int)`、`average()`、`toString()`。\n\n先說說看：**哪些東西已經有了，不用寫？**"),
    step("圖解：跑誰的版本", "read"),
    md("`rounded()` 寫在父類別，裡面呼叫 `average()`。如果物件是 `BestOf`，會跑哪一個 `average()`？"),
    viz(0),
    step("先寫：一起比賽", "code"),
    md("寫 `ScoreBoard` 的 `equals`、`compareTo`，再寫 `Contest` 的 `winner`、`countBestOf`。\n\n`instanceof` 讀成「**是不是這一種？**」就好，會用在 `countBestOf`。"),
    step("改一行", "read"),
    md(TWIST_INTRO),
    twist("sp5-no-super", "constructor 裡，把這行刪掉，", ["BestOf.java", "        super(name, size);\n", "", "ScoreBoard.java:ScoreBoard"], "System.out.println(new BestOf(\"Bo\", 2, 5).getName());", "compile",
      ["名字變成 null", "不能編譯", "一樣"], 1, "沒寫時，Java 會自動加 `super();`。但父類別沒有空的 constructor，所以不能編譯。"),
    twist("sp5-private", "`average` 裡", ["BestOf.java", "        if (getCount() < 2) {", "        if (count < 2) {"], "BestOf b = new BestOf(\"Bo\", 2, 5); b.add(70); System.out.println(b.average());", "compile",
      ["一樣", "不能編譯"], 1, "`count` 在父類別是 `private`。子類別的物件裡有它，但不能直接碰，要用 `getCount()`。"),
    twist("sp5-overload", "`average` 的簽名", ["BestOf.java", "    @Override\n    public double average() {", "    public double average(int x) {", "ScoreBoard.java:average", "ScoreBoard.java:rounded"], "BestOf b = new BestOf(\"Bo\", 2, 0); b.add(90); b.add(60); System.out.println(b.rounded());", "75",
      ["90", "75", "不能編譯"], 1, "參數不同，就只是 overloading，`rounded()` 還是用父類別的 `average()`。寫 `@Override` 的話，Java 會馬上告訴你沒有覆寫到。"),
    twist("sp5-forever", "`toString` 裡", ["BestOf.java", "        return super.toString() + \" (best)\";", "        return toString() + \" (best)\";", "ScoreBoard.java:toString"], "System.out.println(new BestOf(\"Bo\"));", "StackOverflowError",
      ["一樣", "一直呼叫自己，直到壞掉", "不能編譯"], 1, "沒有 `super.`，就是呼叫自己的版本，自己又呼叫自己，永遠不會結束。"),
    twist("sp5-equals", "`equals` 的簽名", ["ScoreBoard.java", "    @Override\n    public boolean equals(Object o) {", "    public boolean equals(ScoreBoard o) {"], "ArrayList<ScoreBoard> l = new ArrayList<ScoreBoard>(); l.add(new ScoreBoard(\"A\")); System.out.println(l.contains(new ScoreBoard(\"A\")));", "false",
      ["true", "false", "不能編譯"], 1, "`contains` 只認得 `equals(Object)`。參數寫成 `ScoreBoard` 是另一個方法，原本的還在，問的是同一個物件嗎。"),
    twist("sp5-tie", "`winner` 裡", ["Contest.java", "b.compareTo(best) > 0", "b.compareTo(best) >= 0", "ScoreBoard.java:compareTo"], "ArrayList<ScoreBoard> l = new ArrayList<ScoreBoard>(); l.add(new ScoreBoard(\"A\")); l.add(new ScoreBoard(\"B\")); System.out.println(Contest.winner(l).getName());", "B",
      ["A", "B", "不能編譯"], 1, "一樣高也會換人，所以變成選後面的。"),
    step("看 code：編譯看誰，執行看誰", "read"),
    {
      type: "fill-table", id: "sp5-poly", title: "可以編譯嗎？可以的話，跑誰的版本？", code: "ScoreBoard x = new BestOf(\"Bo\", 2, 0);", marks: [1],
      head: ["code", "結果"],
      rows: ([["x.average()", "BestOf 的"], ["x.toString()", "BestOf 的"], ["x.getName()", "ScoreBoard 的"], ["x.add(80)", "ScoreBoard 的"], ["x.add(80, 3)", "不能編譯"], ["BestOf y = x;", "不能編譯"]]).map(([c, a]) => ["`" + c + "`", choose(a, ["ScoreBoard 的", "BestOf 的", "不能編譯"])]),
      explain: "**編譯**看宣告的型別：`x` 是 `ScoreBoard`，它沒有 `add(int, int)`。**執行**看真正的物件：物件是 `BestOf`，就用它覆寫的版本。",
    },
    {
      type: "fill-table", id: "sp5-words", title: "這是哪一種？", head: ["情況", "叫什麼"],
      rows: ([["BestOf 重寫 `average()`，參數一樣", "overriding"], ["`add(int)` 和 `add(int, int)`", "overloading"], ["BestOf 是一種 ScoreBoard", "is-a，用 extends"], ["Contest 裡有很多 ScoreBoard", "has-a，用變數或欄位"], ["ScoreBoard 答應做到 `compareTo`", "implements interface"]]).map(([c, a]) => [c, choose(a, ["overriding", "overloading", "is-a，用 extends", "has-a，用變數或欄位", "implements interface"])]),
    },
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

export const tickets: Ticket[] = [p1, p2, p3, p4, p5, cheat];

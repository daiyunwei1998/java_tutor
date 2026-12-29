import type { CodeTask, FillCell, LessonBlock, SourceFile, Ticket } from "../../types";

/*
 * Sprint 5 = CSJava Unit 1–10 review as one program that grows: a drink shop. Every lesson follows the same order:
 * write it (numbered TODOs) → look at the highlighted code and answer → fix the bugs → the small points at a glance.
 * All exercises are original. Solutions: tools/solutions/SH-x/. Cheat sheet pieces: cheatsheet.ts.
 */

const r = String.raw;
const step = (title: string, focus: "read" | "code"): LessonBlock => ({ type: "step", title, focus });
const md = (text: string): LessonBlock => ({ type: "markdown", md: text });
const viz = (vizIndex: number, label = ""): LessonBlock => ({ type: "viz-link", vizIndex, label });
const pick = (id: string, question: string, options: string[], answer: number, explain: string, code?: string, marks?: number[]): LessonBlock =>
  ({ type: "predict", id, question, options, answer, explain, code, marks });

const TYPES = ["int", "double", "String", "boolean", "void"];
const type = (a: string, extra: string[] = []): FillCell => ({ a, opts: [...TYPES, ...extra] });
const args = (a: string, opts: string[]): FillCell => ({ a, opts });
const val = (...a: string[]): FillCell => ({ a });

const CHECK = "寫完按 **✓ Run tests**。不用一次全對，寫一個測一個。";

function lesson(n: number, t: {
  title: string; need: string; goal: string; techniques: string[];
  blocks: LessonBlock[]; visualizations?: Ticket["visualizations"];
  main: string; test: string; files: SourceFile[]; labels: Record<string, string>; hints: string[];
}): Ticket {
  const task: CodeTask = {
    instructions: t.need, files: t.files, mainClass: t.main, testClass: t.test, testLabels: t.labels, hints: t.hints, solution: `SH-${n}`,
  };
  return {
    id: `SH-${n}`, slug: `lesson-${n}`, title: t.title, xp: 0, briefing: t.need, objectives: [],
    learningGoal: { level: n < 5 ? "easy" : n < 8 ? "medium" : "hard", goal: t.goal, techniques: t.techniques },
    blocks: t.blocks, visualizations: t.visualizations ?? [], task,
  };
}
const file = (path: string, content: string, readOnly = false): SourceFile => ({ path, content: content.replace(/^\n/, ""), ...(readOnly ? { readOnly } : {}) });

// ---------- 1 ----------
const l1 = lesson(1, {
  title: "算一杯多少錢",
  need: "奶茶一杯 35 元，買 3 杯，打 9 折，付整數元。",
  goal: "Compute with int and double and know where the decimals go.",
  techniques: ["int division", "casting", "rounding"],
  main: "Shop", test: "ShopTest",
  files: [
    file("Shop.java", r`
public class Shop {

    // 單價 price，買 qty 杯，打 9 折，四捨五入成整數。
    static int pay(int price, int qty) {
        // TODO 1：宣告 int total，存 price * qty

        // TODO 2：宣告 double after，存 total * 0.9

        // TODO 3：把下面的 0 換成 (int) (after + 0.5)
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(pay(35, 3));
    }
}
`),
    file("FindBugs.java", r`
/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. 應該是 0.5，卻得到 0.0
    static double half() {
        return 1 / 2;
    }

    // 2. average(35, 40) 應該是 37.5，卻得到 37.0
    static double average(int a, int b) {
        return (a + b) / 2;
    }

    // 3. lastDigit(17) 應該是 7，卻得到 1
    static int lastDigit(int n) {
        return n / 10;
    }
}
`),
    file("ShopTest.java", r`
import tutor.Check;

public class ShopTest {
    static void testPay() {
        Check.equal(95, Shop.pay(35, 3), "pay(35, 3)");
        Check.equal(9, Shop.pay(10, 1), "pay(10, 1)");
    }
    static void testHalf() { Check.equal(0.5, FindBugs.half(), 0.001, "half()"); }
    static void testAverage() { Check.equal(37.5, FindBugs.average(35, 40), 0.001, "average(35, 40)"); }
    static void testLastDigit() { Check.equal(7, FindBugs.lastDigit(17), "lastDigit(17)"); }
}
`, true),
  ],
  labels: { testPay: "算錢：pay(35, 3) 是 95", testHalf: "找錯 1：half", testAverage: "找錯 2：average", testLastDigit: "找錯 3：lastDigit" },
  hints: ["TODO 1 寫成 `int total = price * qty;`", "兩個 int 相除會丟掉小數。讓其中一個變成 double，例如 `2.0`。", "`%` 是取餘數，`17 % 10` 就是 7。"],
  blocks: [
    step("先寫", "code"),
    md(`**需求**：奶茶一杯 35 元，買 3 杯，打 9 折，付整數元。\n\n打開 \`Shop.java\`，照 TODO 1、2、3 寫。${CHECK}`),
    step("看 code 回答", "read"),
    {
      type: "fill-table", id: "sh1-types", title: "標記的地方，是什麼型別？值是多少？",
      code: "int price = 35;\nint qty = 3;\nint total = price * qty;\ndouble after = total * 0.9;\nint cut = (int) after;\nint pay = (int) (after + 0.5);", marks: [3, 4, 5, 6],
      head: ["看這裡", "型別", "值"],
      rows: [
        ["`price * qty`", type("int"), val("105")],
        ["`total * 0.9`", type("double"), val("94.5")],
        ["`(int) after`", type("int"), val("94")],
        ["`(int) (after + 0.5)`", type("int"), val("95")],
        ["`(35 + 40) / 2`", type("int"), val("37")],
        ["`(35 + 40) / 2.0`", type("double"), val("37.5")],
      ],
      explain: "只要有一邊是 `double`，結果就是 `double`。兩邊都是 `int`，小數直接丟掉。`(int)` 也是直接丟掉，不是四捨五入。",
    },
    pick("sh1-assign", "這行為什麼不能編譯？", ["`double` 放不進 `int`", "3.0 要加引號", "少了 `new`"], 0, "要寫成 `int i = (int) 3.0;`。反過來 `double d = 3;` 可以。", "int i = 3.0;", [1]),
    step("找錯", "code"),
    md(`打開 \`FindBugs.java\`，每個方法只有 **1 個錯**。註解寫了應該得到什麼、實際得到什麼。${CHECK}`),
    step("小點", "read"),
    md(r`| 看到 | 記住 |
| --- | --- |
| ${"`=`"} | 右邊先算完，再存進左邊 |
| ${"`17 % 5`"} | 餘數，是 2 |
| ${"`x += 3`"} | 等於 ${"`x = x + 3`"} |
| ${"`m = k++`"} | 先把舊的 ${"`k`"} 給 ${"`m`"}，${"`k`"} 再加 1 |
| ${"`final`"} | 設定後不能再改 |
| ${"`int`"} 太大 | 會繞回負數（overflow） |
| ${"`0.1 + 0.2`"} | 不會剛好是 0.3 |
| ${"`5 / 0`"}、${"`5.0 / 0`"} | 前者執行時出錯，後者是 Infinity |
| ${"`print`"}、${"`println`"} | 後者會換行 |
| ${"`main`"} | 程式從這裡開始跑 |
| ${"`.java`"}、${"`.class`"} | 你寫的檔案、編譯後的檔案 |
| ${"`Scanner`"} | 讀鍵盤輸入，${"`nextInt()`"} 讀整數 |`),
  ],
});

// ---------- 2 ----------
const l2 = lesson(2, {
  title: "讀懂杯子上的標籤",
  need: "標籤寫著 \"Milk Tea-L\"，要拆出名稱和尺寸。",
  goal: "Use String and Math methods from their signatures.",
  techniques: ["indexOf", "substring", "immutable String", "Math.random"],
  main: "Label", test: "LabelTest",
  files: [
    file("Label.java", r`
public class Label {

    // name("Milk Tea-L") 回傳 "Milk Tea"
    static String name(String order) {
        // TODO 1：宣告 int dash，用 order.indexOf("-") 找位置

        // TODO 2：回傳 order.substring(0, dash)
        return "";
    }

    // size("Milk Tea-L") 回傳 "L"
    static String size(String order) {
        // TODO 3：宣告 int dash，找 "-" 的位置

        // TODO 4：回傳 "-" 後面的字，從 dash + 1 開始
        return "";
    }

    // 取餐號：1 到 50 的亂數
    static int ticket() {
        // TODO 5：回傳 (int) (Math.random() * 50) + 1
        return 0;
    }

    public static void main(String[] args) {
        String order = "Milk Tea-L";
        System.out.println(name(order));
        System.out.println(size(order));
        System.out.println(ticket());
    }
}
`),
    file("FindBugs.java", r`
/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. shout("tea") 應該是 "TEA"，卻得到 "tea"
    static String shout(String name) {
        name.toUpperCase();
        return name;
    }

    // 2. first4("Milk Tea") 應該是 "Milk"，卻得到 "Mil"
    static String first4(String s) {
        return s.substring(0, 3);
    }

    // 3. next("35") 應該是 36，卻得到 351
    static int next(String s) {
        return Integer.parseInt(s + 1);
    }
}
`),
    file("LabelTest.java", r`
import tutor.Check;

public class LabelTest {
    static void testName() {
        Check.equal("Milk Tea", Label.name("Milk Tea-L"), "name(\"Milk Tea-L\")");
        Check.equal("Cocoa", Label.name("Cocoa-M"), "name(\"Cocoa-M\")");
    }
    static void testSize() {
        Check.equal("L", Label.size("Milk Tea-L"), "size(\"Milk Tea-L\")");
        Check.equal("XL", Label.size("Cocoa-XL"), "size(\"Cocoa-XL\")");
    }
    static void testTicket() {
        boolean changes = false;
        int first = Label.ticket();
        for (int i = 0; i < 500; i++) {
            int t = Label.ticket();
            Check.isTrue(t >= 1 && t <= 50, "ticket() must be 1 to 50, but got " + t);
            if (t != first) changes = true;
        }
        Check.isTrue(changes, "ticket() always gives the same number");
    }
    static void testShout() { Check.equal("TEA", FindBugs.shout("tea"), "shout(\"tea\")"); }
    static void testFirst4() { Check.equal("Milk", FindBugs.first4("Milk Tea"), "first4(\"Milk Tea\")"); }
    static void testNext() { Check.equal(36, FindBugs.next("35"), "next(\"35\")"); }
}
`, true),
  ],
  labels: { testName: "拆出名稱", testSize: "拆出尺寸", testTicket: "取餐號 1 到 50", testShout: "找錯 1：shout", testFirst4: "找錯 2：first4", testNext: "找錯 3：next" },
  hints: ["`int dash = order.indexOf(\"-\");`", "String 不會改自己。新的字串要存起來，或直接回傳。", "先把文字變成 int，再加 1。"],
  blocks: [
    step("先寫", "code"),
    md(`**需求**：標籤寫著 \`"Milk Tea-L"\`，要拆出名稱和尺寸，再給一個取餐號。\n\n打開 \`Label.java\`，照 TODO 1 到 5 寫。${CHECK}`),
    step("看 code 回答", "read"),
    {
      type: "fill-table", id: "sh2-sig", title: "每個方法收什麼？回傳什麼？", code: "String order = \"Milk Tea-L\";",
      head: ["呼叫", "收什麼型別", "回傳型別", "值"],
      rows: [
        ["`order.length()`", args("沒有", ["沒有", "int", "int, int", "String"]), type("int"), val("10")],
        ["`order.indexOf(\"-\")`", args("String", ["沒有", "int", "int, int", "String"]), type("int"), val("8")],
        ["`order.indexOf(\"x\")`", args("String", ["沒有", "int", "int, int", "String"]), type("int"), val("-1")],
        ["`order.substring(0, 8)`", args("int, int", ["沒有", "int", "int, int", "String"]), type("String"), val("\"Milk Tea\"", "Milk Tea")],
        ["`order.substring(9)`", args("int", ["沒有", "int", "int, int", "String"]), type("String"), val("\"L\"", "L")],
      ],
      explain: "`substring` 有兩個版本：給兩個數字（結尾不包含），或給一個數字（拿到最後）。Java 看你給了幾個、什麼型別來決定。",
    },
    pick("sh2-immutable", "跑完標記的這行，`name` 是什麼？", ["`\"TEA\"`", "`\"tea\"`"], 1, "String 從不改自己。`toUpperCase()` 會給你一個**新的**字串，但這裡沒有存起來。", "String name = \"tea\";\nname.toUpperCase();", [2]),
    step("找錯", "code"),
    md(`打開 \`FindBugs.java\`，每個方法只有 **1 個錯**。${CHECK}`),
    step("小點", "read"),
    md(r`| 看到 | 記住 |
| --- | --- |
| String 的方法 | 從不改自己；要新字串就存起來 |
| ${"`\"a\" + 1 + 2`"} | ${"`\"a12\"`"}，從左邊開始接 |
| ${"`1 + 2 + \"a\"`"} | ${"`\"3a\"`"}，先加完才接 |
| ${"`\"\\n\"`"}、${"`\"\\\"\"`"} | 換行、雙引號 |
| ${"`null`"} | 沒有指向任何物件；對它呼叫方法會出錯 |
| ${"`s.compareTo(t)`"} | 負數代表 ${"`s`"} 排前面，0 代表相同 |
| ${"`Math.pow`"}、${"`Math.sqrt`"} | 左邊直接寫 ${"`Math`"}，回傳 ${"`double`"} |
| ${"`Integer.parseInt(\"35\")`"} | 把文字變成 ${"`int`"} |`),
  ],
});

// ---------- 3 ----------
const l3 = lesson(3, {
  title: "大杯加價、滿額折扣",
  need: "L 加 10 元，M 加 5 元。滿 100 元而且是會員，折 10 元。",
  goal: "Tell =, == and equals apart and combine conditions.",
  techniques: ["if / else if", "= vs == vs equals", "&& and short-circuit"],
  main: "Price", test: "PriceTest",
  files: [
    file("Price.java", r`
public class Price {

    static int pay(int base, String size, boolean member) {
        int pay = base;
        // TODO 1：如果 size 的內容是 "L"，pay 加 10

        // TODO 2：否則如果 size 的內容是 "M"，pay 加 5

        // TODO 3：如果 pay 大於等於 100，而且 member 是 true，pay 減 10

        return pay;
    }

    public static void main(String[] args) {
        System.out.println(pay(95, "L", true));
        System.out.println(pay(95, "M", false));
    }
}
`),
    file("FindBugs.java", r`
/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. 內容都是 "L"，應該是 true，卻得到 false
    static boolean isLarge(String size) {
        return size == "L";
    }

    // 2. sign(false) 應該是 "closed"，卻得到 "open"
    static String sign(boolean open) {
        if (open = true) {
            return "open";
        }
        return "closed";
    }

    // 3. extra(false) 應該是 0，卻得到 10
    static int extra(boolean big) {
        int pay = 0;
        if (big); { pay += 10; }
        return pay;
    }

    // 4. grade(95) 應該是 "A"，卻得到 "B"
    static String grade(int score) {
        String g = "C";
        if (score >= 90) { g = "A"; }
        if (score >= 80) { g = "B"; }
        return g;
    }
}
`),
    file("PriceTest.java", r`
import tutor.Check;

public class PriceTest {
    static void testLarge() { Check.equal(45, Price.pay(35, new String("L"), false), "pay(35, \"L\", false)"); }
    static void testMedium() { Check.equal(40, Price.pay(35, new String("M"), false), "pay(35, \"M\", false)"); }
    static void testSmall() { Check.equal(35, Price.pay(35, "S", true), "pay(35, \"S\", true)"); }
    static void testMember() {
        Check.equal(95, Price.pay(95, new String("L"), true), "pay(95, \"L\", true)");
        Check.equal(105, Price.pay(95, new String("L"), false), "pay(95, \"L\", false)");
        Check.equal(90, Price.pay(100, "S", true), "pay(100, \"S\", true)");
    }
    static void testIsLarge() {
        Check.isTrue(FindBugs.isLarge(new String("L")), "isLarge(\"L\") should be true");
        Check.isTrue(!FindBugs.isLarge("M"), "isLarge(\"M\") should be false");
    }
    static void testSign() {
        Check.equal("closed", FindBugs.sign(false), "sign(false)");
        Check.equal("open", FindBugs.sign(true), "sign(true)");
    }
    static void testExtra() {
        Check.equal(0, FindBugs.extra(false), "extra(false)");
        Check.equal(10, FindBugs.extra(true), "extra(true)");
    }
    static void testGrade() {
        Check.equal("A", FindBugs.grade(95), "grade(95)");
        Check.equal("B", FindBugs.grade(85), "grade(85)");
        Check.equal("C", FindBugs.grade(50), "grade(50)");
    }
}
`, true),
  ],
  labels: { testLarge: "L 加 10", testMedium: "M 加 5", testSmall: "其他不加", testMember: "滿 100 而且是會員，折 10", testIsLarge: "找錯 1：isLarge", testSign: "找錯 2：sign", testExtra: "找錯 3：extra", testGrade: "找錯 4：grade" },
  hints: ["字串比內容：`size.equals(\"L\")`", "「而且」是 `&&`。先寫 TODO 1、2，再寫 TODO 3，因為要用加價後的 `pay`。", "看清楚是 `=` 還是 `==`，還有 `if (...)` 後面有沒有多一個分號。"],
  blocks: [
    step("先寫", "code"),
    md(`**需求**：L 加 10 元，M 加 5 元，其他不加。加完以後，滿 100 元**而且**是會員，折 10 元。\n\n打開 \`Price.java\`，照 TODO 1、2、3 寫。${CHECK}`),
    step("看 code 回答", "read"),
    {
      type: "fill-table", id: "sh3-eq", title: "=、==、equals 各做什麼？",
      code: "String a = new String(\"L\");\nString b = new String(\"L\");", marks: [1, 2],
      head: ["code", "在做什麼", "結果"],
      rows: [
        ["`a == b`", args("問：是不是同一個物件", ["問：是不是同一個物件", "問：內容一不一樣", "把右邊存進左邊"]), args("false", ["true", "false"])],
        ["`a.equals(b)`", args("問：內容一不一樣", ["問：是不是同一個物件", "問：內容一不一樣", "把右邊存進左邊"]), args("true", ["true", "false"])],
        ["`a = b;` 之後再問 `a == b`", args("把右邊存進左邊", ["問：是不是同一個物件", "問：內容一不一樣", "把右邊存進左邊"]), args("true", ["true", "false"])],
      ],
      explain: "`new` 了兩次，就是兩個物件，所以 `==` 是 `false`。`a = b` 之後，兩個變數指向同一個物件，`==` 才是 `true`。",
    },
    pick("sh3-null", "`s` 是 `null` 時，標記的這行會出錯嗎？", ["會，NullPointerException", "不會，結果是 false"], 1, "左邊 `s != null` 已經是 `false`，`&&` 就不看右邊了。順序反過來就會出錯。", "String s = null;\nboolean ok = s != null && s.equals(\"L\");", [2]),
    pick("sh3-demorgan", "`!(a && b)` 等於哪一個？", ["`!a && !b`", "`!a || !b`"], 1, "把 `!` 拆進去時，`&&` 要變成 `||`。「不是兩個都對」就是「至少有一個錯」。"),
    step("找錯", "code"),
    md(`打開 \`FindBugs.java\`，每個方法只有 **1 個錯**。${CHECK}`),
    step("小點", "read"),
    md(r`| 看到 | 記住 |
| --- | --- |
| ${"`if / else if / else`"} | 由上往下，只走第一個成立的 |
| 連續幾個 ${"`if`"} | 每一個都會檢查 |
| 沒有大括號 | ${"`if`"} 只管下一行 |
| ${"`else`"} | 跟最近的 ${"`if`"} 配對 |
| ${"`&&`"}、${"`\\|\\|`"} | 左邊已經能決定，右邊就不看 |
| ${"`!(x > 5)`"} | 等於 ${"`x <= 5`"} |`),
  ],
});

// ---------- 4 ----------
const l4 = lesson(4, {
  title: "同一件事做很多次",
  need: "加總號碼、算幾天賣完、數字串裡有幾個字。",
  goal: "Choose for or while and get the bounds right.",
  techniques: ["for", "while", "loop bounds", "nested loops"],
  main: "Loops", test: "LoopsTest",
  files: [
    file("Loops.java", r`
public class Loops {

    // A. sum(5) 是 1 + 2 + 3 + 4 + 5
    static int sum(int n) {
        int sum = 0;
        // TODO 1：寫 for，i 從 1 到 n（n 也要）
        // TODO 2：迴圈裡把 i 加進 sum

        return sum;
    }

    // B. 有 left 杯，每天賣 perDay 杯，幾天賣完？
    static int days(int left, int perDay) {
        int days = 0;
        // TODO 3：寫 while，left 大於 0 就繼續
        // TODO 4：迴圈裡 left 減 perDay，days 加 1

        return days;
    }

    // C. w 裡面有幾個 "a"
    static int countA(String w) {
        int count = 0;
        // TODO 5：寫 for，i 從 0 開始，條件是 i < w.length()
        // TODO 6：如果 w.substring(i, i + 1) 的內容是 "a"，count 加 1

        return count;
    }

    public static void main(String[] args) {
        System.out.println(sum(5));
        System.out.println(days(100, 30));
        System.out.println(countA("banana"));
    }
}
`),
    file("FindBugs.java", r`
/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. spaced("tea") 應該是 "t e a "，卻越界
    static String spaced(String w) {
        String r = "";
        for (int i = 0; i <= w.length(); i++) {
            r = r + w.substring(i, i + 1) + " ";
        }
        return r;
    }

    // 2. reverse("tea") 應該是 "aet"，卻得到 "tea"
    static String reverse(String w) {
        String r = "";
        for (int i = 0; i < w.length(); i++) {
            r = r + w.substring(i, i + 1);
        }
        return r;
    }

    // 3. stars(3) 應該有 3 行（1、2、3 顆），卻每行都 3 顆
    static String stars(int n) {
        String r = "";
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
                r = r + "*";
            }
            r = r + "\n";
        }
        return r;
    }
}
`),
    file("LoopsTest.java", r`
import tutor.Check;

public class LoopsTest {
    static void testSum() {
        Check.equal(15, Loops.sum(5), "sum(5)");
        Check.equal(1, Loops.sum(1), "sum(1)");
    }
    static void testDays() {
        Check.equal(4, Loops.days(100, 30), "days(100, 30)");
        Check.equal(3, Loops.days(90, 30), "days(90, 30)");
        Check.equal(0, Loops.days(0, 30), "days(0, 30)");
    }
    static void testCountA() {
        Check.equal(3, Loops.countA("banana"), "countA(\"banana\")");
        Check.equal(0, Loops.countA("milk"), "countA(\"milk\")");
    }
    static void testSpaced() { Check.equal("t e a ", FindBugs.spaced("tea"), "spaced(\"tea\")"); }
    static void testReverse() { Check.equal("aet", FindBugs.reverse("tea"), "reverse(\"tea\")"); }
    static void testStars() { Check.equal("*\n**\n***\n", FindBugs.stars(3), "stars(3)"); }
}
`, true),
  ],
  labels: { testSum: "A：加總 1 到 n", testDays: "B：幾天賣完", testCountA: "C：數 a", testSpaced: "找錯 1：spaced", testReverse: "找錯 2：reverse", testStars: "找錯 3：stars" },
  hints: ["`for (int i = 1; i <= n; i++) { sum += i; }`", "while 裡一定要改變 `left`，不然停不下來。", "內圈要跑幾次，跟外圈的 `i` 有關。"],
  blocks: [
    step("先寫", "code"),
    md(`三個小需求，一個一個寫：\n\n- **A**：1 加到 n\n- **B**：有 100 杯，每天賣 30 杯，幾天賣完？\n- **C**：\`"banana"\` 有幾個 \`"a"\`？\n\n先問自己：**知道要跑幾次嗎？** 知道用 \`for\`，只知道何時停用 \`while\`。${CHECK}`),
    step("看 code 回答", "read"),
    {
      type: "fill-table", id: "sh4-trace", title: "跑完之後是多少？",
      code: "int left = 100, days = 0;\nwhile (left > 0) {\n    left -= 30;\n    days++;\n}\n\nString w = \"banana\";\nfor (int i = 0; i < w.length(); i++) { ... }", marks: [2, 8],
      head: ["問題", "答案"],
      rows: [
        ["while 結束時，`days`", val("4")],
        ["while 結束時，`left`", val("-20")],
        ["for 最後一次進去時，`i`", val("5")],
        ["for 總共跑幾次", val("6")],
      ],
      explain: "`left` 依序是 70、40、10、-20，到 -20 才停。`\"banana\"` 有 6 個字，位置是 0 到 5，所以條件是 `<`。",
    },
    pick("sh4-infinite", "這個迴圈會怎樣？", ["跑 100 次", "停不下來", "一次都不跑"], 1, "`left` 從來沒有改變，條件永遠成立。要加 `left -= 30;`。", "int left = 100, days = 0;\nwhile (left > 0) {\n    days++;\n}", [3]),
    pick("sh4-nested", "總共印出幾顆星？", ["3", "6", "9"], 1, "外圈走一步，內圈重新跑一輪：1 + 2 + 3 = 6。", "for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print(\"*\");\n    }\n}", [2]),
    step("找錯", "code"),
    md(`打開 \`FindBugs.java\`，每個方法只有 **1 個錯**。看不出來就按 **🐞 Debug**，一步一步看變數。${CHECK}`),
    step("小點", "read"),
    md(r`| 看到 | 記住 |
| --- | --- |
| 知道跑幾次 | 用 ${"`for`"} |
| 只知道何時停 | 用 ${"`while`"} |
| 讀到 -1 就停 | -1 叫 sentinel，不要算進去 |
| 巢狀迴圈 | 外圈走一步，內圈重新跑完一輪 |`),
  ],
});

// ---------- 5 ----------
const l5 = lesson(5, {
  title: "把算錢包成工具",
  need: "到處都要算錢，寫成方法，不要每次重寫。",
  goal: "Read a signature and predict which overload runs.",
  techniques: ["parameters", "return types", "overloading", "pass by value"],
  main: "Tools", test: "ToolsTest",
  files: [
    file("Tools.java", r`
public class Tools {

    // TODO 1：收杯數，回傳 qty * 35
    static int price(int qty) {
        return 0;
    }

    // TODO 2：收杯數和折扣，回傳 qty * 35 * rate
    static double price(int qty, double rate) {
        return 0;
    }

    // TODO 3：收尺寸，內容是 "L" 回傳 45，否則回傳 35
    static int price(String size) {
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(price(3));
        System.out.println(price(2, 0.9));
        System.out.println(price("L"));
    }
}
`),
    file("FindBugs.java", r`
/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. hasA("tea") 應該是 true，卻得到 false
    static boolean hasA(String w) {
        for (int i = 0; i < w.length(); i++) {
            if (w.substring(i, i + 1).equals("a")) {
                return true;
            } else {
                return false;
            }
        }
        return false;
    }

    static void addTen(int n) {
        n += 10;
    }

    // 2. withCup(5) 應該是 15，卻得到 5。只改 withCup。
    static int withCup(int pay) {
        addTen(pay);
        return pay;
    }
}
`),
    file("ToolsTest.java", r`
import tutor.Check;

public class ToolsTest {
    static void testQty() { Check.equal(105, Tools.price(3), "price(3)"); }
    static void testRate() { Check.equal(63.0, Tools.price(2, 0.9), 0.001, "price(2, 0.9)"); }
    static void testSize() {
        Check.equal(45, Tools.price(new String("L")), "price(\"L\")");
        Check.equal(35, Tools.price("M"), "price(\"M\")");
    }
    static void testHasA() {
        Check.isTrue(FindBugs.hasA("tea"), "hasA(\"tea\") should be true");
        Check.isTrue(!FindBugs.hasA("milk"), "hasA(\"milk\") should be false");
    }
    static void testWithCup() { Check.equal(15, FindBugs.withCup(5), "withCup(5)"); }
}
`, true),
  ],
  labels: { testQty: "TODO 1：price(int)", testRate: "TODO 2：price(int, double)", testSize: "TODO 3：price(String)", testHasA: "找錯 1：hasA", testWithCup: "找錯 2：withCup" },
  hints: ["每個方法只要改 return 那一行；TODO 3 需要一個 if。", "找到就 return true。全部看完都沒有，才能 return false。", "方法拿到的是複製的值，`addTen` 改不到外面的 `pay`。"],
  blocks: [
    step("先寫", "code"),
    md(`**需求**：到處都要算錢，寫成方法。三個方法都叫 \`price\`，但收的東西不同。\n\n打開 \`Tools.java\`，寫 TODO 1、2、3。${CHECK}`),
    step("看 signature", "read"),
    {
      type: "fill-table", id: "sh5-over", title: "這行會呼叫哪一個？",
      code: "static int    price(int qty)               // 1\nstatic double price(int qty, double rate)  // 2\nstatic int    price(String size)           // 3", marks: [1, 2, 3],
      head: ["呼叫", "給了什麼型別", "呼叫哪一個", "回傳型別"],
      rows: (["1|price(3)|int|int", "2|price(2, 0.9)|int, double|double", "3|price(\"L\")|String|int", "不能編譯|price(2.0)|double|不能編譯", "不能編譯|price(\"L\", 2)|String, int|不能編譯"]).map((s) => {
        const [which, call, given, ret] = s.split("|");
        return ["`" + call + "`", args(given, ["int", "double", "String", "int, double", "String, int"]), args(which, ["1", "2", "3", "不能編譯"]), type(ret, ["不能編譯"])];
      }),
      explain: "Java 看參數的**數量、型別、順序**。`2.0` 是 `double`，不會自動變成 `int`，所以沒有版本符合。",
    },
    pick("sh5-ret", "這行可以編譯嗎？", ["可以", "不行，回傳的是 double"], 1, "`price(2, 0.9)` 回傳 `double`，不能直接存進 `int`。", "int x = price(2, 0.9);", [1]),
    pick("sh5-onlyret", "只改回傳型別，可以算 overloading 嗎？", ["可以", "不行，不能編譯"], 1, "`price(3)` 這樣呼叫時，Java 分不出你要哪一個。參數一定要不同。", "static int    price(int qty)\nstatic double price(int qty)", [1, 2]),
    pick("sh5-copy", "跑完標記的這行，`x` 是多少？", ["5", "15"], 0, "方法拿到的是**複製**的值，改 `n` 不會改到 `x`。", "static void addTen(int n) { n += 10; }\n\nint x = 5;\naddTen(x);", [4]),
    step("找錯", "code"),
    md(`打開 \`FindBugs.java\`，修好 \`hasA\` 和 \`withCup\`。${CHECK}`),
    step("小點", "read"),
    md(r`| 看到 | 記住 |
| --- | --- |
| ${"`void`"} | 沒有回傳值，不能存進變數 |
| ${"`return`"}、${"`println`"} | 前者把值交回去，後者只是印出來 |
| parameter、argument | 定義時的名字、呼叫時給的值 |
| ${"`static`"} 方法 | 不用先 ${"`new`"} |
| 方法裡宣告的變數 | 方法結束就不能用了（scope） |
| 方法 A 呼叫 B | B 跑完，才回到 A 繼續 |
| ${"`/** ... */`"} | Javadoc，寫清楚收什麼、回傳什麼 |
| 前置、後置條件 | 呼叫前要成立的事、執行後保證的事 |`),
  ],
});

// ---------- 6 ----------
const l6 = lesson(6, {
  title: "一杯飲料有自己的資料",
  need: "每杯都有口味和容量，把它們放在一起，寫成 class。",
  goal: "Separate class from object and write a small class.",
  techniques: ["new", "constructor and this", "private and getters", "references", "static"],
  main: "Main", test: "CupTest",
  files: [
    file("Main.java", r`
public class Main {

    // TODO 1：把 null 換成 new Cup("tea", 300)
    static Cup makeTea() {
        return null;
    }

    // TODO 2：做一杯 milk，200 ml
    static Cup makeMilk() {
        return null;
    }

    public static void main(String[] args) {
        Cup a = makeTea();
        Cup b = makeMilk();
        System.out.println(a);
        System.out.println(b);
    }
}
`),
    file("Cup.java", r`
public class Cup {
    // TODO 5：兩個欄位最前面都加上 private
    String flavor;
    int ml;
    private static int made = 0;

    public Cup(String flavor, int ml) {
        // TODO 3：把參數 flavor 存進這個杯子：this.flavor = flavor;
        // TODO 4：用同樣的方法存 ml

        // TODO 9：加一行 made++;
    }

    // TODO 6：ml 減掉 n
    public void drink(int n) {
    }

    // TODO 7：回傳 ml
    public int getMl() {
        return 0;
    }

    // TODO 8：回傳 flavor + " " + ml
    public String label() {
        return "";
    }

    // TODO 10：回傳 made
    public static int getMade() {
        return 0;
    }
}
`),
    file("Straw.java", r`
/* 找錯：new Straw("red").color 應該是 "red"，卻是 null。只有 1 個錯。 */
public class Straw {
    String color;

    public Straw(String color) {
        color = color;
    }
}
`),
    file("CupTest.java", r`
import java.lang.reflect.Field;
import java.lang.reflect.Modifier;
import tutor.Check;

public class CupTest {
    static Object field(Cup c, String name) {
        try {
            Field f = Cup.class.getDeclaredField(name);
            f.setAccessible(true);
            return f.get(c);
        } catch (Exception e) {
            throw new AssertionError("Cup needs a field named " + name);
        }
    }
    static void testNew() {
        Cup a = Main.makeTea();
        Cup b = Main.makeMilk();
        Check.isTrue(a != null && b != null, "makeTea() and makeMilk() must return a new Cup, not null");
        Check.notSame(a, b, "tea and milk must be two different cups");
    }
    static void testConstructor() {
        Cup a = new Cup("tea", 300);
        Check.equal("tea", field(a, "flavor"), "new Cup(\"tea\", 300).flavor");
        Check.equal(300, field(a, "ml"), "new Cup(\"tea\", 300).ml");
    }
    static void testPrivate() {
        for (String n : new String[]{"flavor", "ml"}) {
            try {
                Check.isTrue(Modifier.isPrivate(Cup.class.getDeclaredField(n).getModifiers()), n + " is not private yet");
            } catch (NoSuchFieldException e) {
                throw new AssertionError("Cup needs a field named " + n);
            }
        }
    }
    static void testDrink() {
        Cup a = new Cup("tea", 300);
        Cup b = new Cup("milk", 200);
        a.drink(100);
        Check.equal(200, a.getMl(), "a.getMl() after a.drink(100)");
        Check.equal(200, b.getMl(), "b.getMl() (b did not drink)");
    }
    static void testLabel() { Check.equal("tea 300", new Cup("tea", 300).label(), "label()"); }
    static void testMade() {
        int before = Cup.getMade();
        new Cup("tea", 300);
        new Cup("milk", 200);
        Check.equal(before + 2, Cup.getMade(), "Cup.getMade() after two more cups");
    }
    static void testStraw() { Check.equal("red", new Straw("red").color, "new Straw(\"red\").color"); }
}
`, true),
  ],
  labels: { testNew: "TODO 1、2：new 出兩個杯子", testConstructor: "TODO 3、4：一做出來就有值", testPrivate: "TODO 5：欄位是 private", testDrink: "TODO 6、7：喝掉 a，b 不變", testLabel: "TODO 8：label", testMade: "TODO 9、10：總共做了幾個", testStraw: "找錯：Straw" },
  hints: ["`return new Cup(\"tea\", 300);`", "左邊 `this.ml` 是杯子的欄位，右邊 `ml` 是傳進來的參數。", "`made` 是 static，全部杯子共用一個。"],
  visualizations: [{ type: "trace", title: "模板和杯子", traceId: "cup-objects" }],
  blocks: [
    step("模板和杯子", "read"),
    md("**需求**：每杯都有口味和容量。用一堆分開的變數會亂，所以把它們放在一起。"),
    pick("sh6-zero", "只有下面這段 code 時，現在有幾個杯子？", ["0 個", "1 個"], 0, "`class` 只是**模板**，規定每個杯子都有 `flavor` 和 `ml`。", "class Cup {\n    String flavor;\n    int ml;\n}"),
    pick("sh6-new", "哪個字真的做出一個杯子？", ["`Cup`", "`a`", "`new`"], 2, "`new` 做出 object。`a` 只是指向它的變數。", "Cup a = new Cup(\"tea\", 300);", [1]),
    md("一步一步看模板怎麼變成杯子："),
    viz(0),
    step("用模板做 object", "code"),
    md(`怎麼用這張模板做出一個 object？\n\n打開 \`Main.java\`，寫 **TODO 1、2**，先過第一個測試就好。`),
    step("一做出來就有值", "code"),
    md("怎麼讓杯子一做出來就有口味和容量？\n\n打開 `Cup.java`，寫 **TODO 3、4**。"),
    pick("sh6-this", "標記的這行，`this.ml` 是誰？", ["傳進來的參數", "這個杯子的欄位"], 1, "左邊是杯子的欄位，右邊的 `ml` 是參數。", "Cup(String flavor, int ml) {\n    this.flavor = flavor;\n    this.ml = ml;\n}", [3]),
    step("叫杯子做事", "code"),
    md("1. 不想讓外面亂改怎麼辦？寫 **TODO 5**。\n2. 怎麼叫某一個杯子做事？寫 **TODO 6、7、8**。"),
    pick("sh6-private", "在別的 class 寫這行可以嗎？", ["可以", "不能編譯"], 1, "`private` 只有 `Cup` 自己能用。外面要看，就用 `a.getMl()`。", "a.ml = 5;", [1]),
    step("全部共用一個數字", "code"),
    md("想知道總共做了幾個杯子。這個數字屬於一個杯子，還是全部？\n\n寫 **TODO 9、10**。"),
    pick("sh6-static", "`getMade()` 是 `static`，要怎麼呼叫？", ["`Cup.getMade()`", "`new getMade()`"], 0, "`static` 屬於整個 class，所以用 class 的名字。"),
    step("看 code 回答", "read"),
    {
      type: "fill-table", id: "sh6-ref", title: "從上往下跑，每一行之後是多少？",
      code: "Cup a = new Cup(\"tea\", 300);\nCup b = new Cup(\"milk\", 200);\na.drink(100);\nCup c = a;\nc.drink(50);", marks: [3, 4, 5],
      head: ["跑完", "問", "答案"],
      rows: [
        ["第 3 行", "`a.getMl()`", val("200")],
        ["第 3 行", "`b.getMl()`", val("200")],
        ["第 4 行", "總共幾個杯子", val("2")],
        ["第 5 行", "`a.getMl()`", val("150")],
      ],
      explain: "沒有 `new` 就沒有新杯子。`c` 和 `a` 指向同一個，所以從 `c` 喝，`a` 也會變少。",
    },
    {
      type: "fill-table", id: "sh6-sig", title: "Cup 的 signature",
      head: ["code", "收什麼型別", "回傳型別"],
      rows: [
        ["`new Cup(\"tea\", 300)`", args("String, int", ["沒有", "int", "String", "String, int"]), type("Cup", ["Cup"])],
        ["`a.drink(100)`", args("int", ["沒有", "int", "String", "String, int"]), type("void")],
        ["`a.getMl()`", args("沒有", ["沒有", "int", "String", "String, int"]), type("int")],
        ["`a.label()`", args("沒有", ["沒有", "int", "String", "String, int"]), type("String")],
      ],
    },
    step("找錯", "code"),
    md(`打開 \`Straw.java\`，只有 **1 個錯**。${CHECK}\n\n**停一下**：全部通過後，按 **↺ Reset**，不看前面再寫一次 \`Cup\`。做得到再進下一關。`),
    step("小點", "read"),
    md(r`| 看到 | 記住 |
| --- | --- |
| 沒設定的欄位 | 數字是 0、${"`boolean`"} 是 ${"`false`"}、物件是 ${"`null`"} |
| 完全沒寫 constructor | Java 送一個空的；自己寫了就不送 |
| constructor | 名字和 class 一樣，沒有回傳型別 |
| 兩個 constructor | 參數不同就可以，也是 overloading；${"`this(flavor, 500)`"} 可以呼叫另一個 |
| getter、setter | 一個看，一個改 |
| ${"`static`"} 方法 | 不能用 ${"`this`"} |
| 把物件傳進方法 | 方法改的是同一個物件 |`),
  ],
});

const CUP = r`
public class Cup {
    private String flavor;
    private int ml;

    public Cup(String flavor, int ml) {
        this.flavor = flavor;
        this.ml = ml;
    }

    public void drink(int n) { ml -= n; }
    public int getMl() { return ml; }
    public String getFlavor() { return flavor; }
    public String label() { return flavor + " " + ml; }
}
`;

// ---------- 7 ----------
const l7 = lesson(7, {
  title: "一張訂單有很多杯",
  need: "客人會加點、換口味、取消，訂單要裝得下很多杯。",
  goal: "Pick array or ArrayList from the need, then add, read, replace, remove and loop.",
  techniques: ["array vs ArrayList", "add / get / set / remove", "for vs for-each", "removing in a loop"],
  main: "Main", test: "OrderTest",
  files: [
    file("Order.java", r`
import java.util.ArrayList;

public class Order {
    private ArrayList<Cup> cups = new ArrayList<Cup>();

    // TODO 1：客人點一杯，加在最後面
    public void addCup(Cup c) {
    }

    // TODO 2：這杯要最先做，加在最前面（位置 0）
    public void addFirst(Cup c) {
    }

    // TODO 3：總共幾杯
    public int count() {
        return 0;
    }

    // TODO 4：看第 i 杯
    public Cup getCup(int i) {
        return null;
    }

    // TODO 5：第 i 杯換成 c
    public void change(int i, Cup c) {
    }

    // TODO 6：取消第 i 杯，並回傳被取消的那杯
    public Cup cancel(int i) {
        return null;
    }

    // TODO 7：全部共幾 ml。不需要位置，用 for-each
    public int totalMl() {
        int total = 0;

        return total;
    }

    // TODO 8：每杯一行，前面加編號："1. tea 300\n2. milk 200\n"
    //         需要位置，用 for
    public String numbered() {
        String r = "";

        return r;
    }

    // TODO 9：這個口味在第幾個位置？找不到回傳 -1
    public int find(String flavor) {
        return -1;
    }

    // TODO 10：刪掉所有 0 ml 的空杯，從後面往前
    public void removeEmpty() {
    }
}
`),
    file("FindBugs.java", r`
import java.util.ArrayList;

/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. 應該全部變成 0，卻沒有變
    static void reset(int[] sales) {
        for (int x : sales) {
            x = 0;
        }
    }

    // 2. [5, 3, 1] 刪掉「數字 1」應該剩 [5, 3]，卻剩 [5, 1]
    static void removeOne(ArrayList<Integer> nums) {
        nums.remove(1);
    }

    // 3. 應該拿到最後一個，卻越界
    static String last(ArrayList<String> names) {
        return names.get(names.size());
    }
}
`),
    file("Cup.java", CUP, true),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        Order o = new Order();
        o.addCup(new Cup("tea", 300));
        o.addCup(new Cup("milk", 200));
        o.addFirst(new Cup("cocoa", 250));
        System.out.print(o.numbered());
        System.out.println(o.count() + " cups, " + o.totalMl() + " ml");
    }
}
`),
    file("OrderTest.java", r`
import java.util.ArrayList;
import java.util.Arrays;
import tutor.Check;

public class OrderTest {
    static Order order(int... mls) {
        Order o = new Order();
        for (int i = 0; i < mls.length; i++) o.addCup(new Cup("c" + i, mls[i]));
        return o;
    }
    static String at(Order o, int i) {
        Cup c = o.getCup(i);
        return c == null ? "null" : c.getFlavor();
    }
    static void testAdd() {
        Order o = order(300, 200);
        Check.equal(2, o.count(), "count() after two addCup");
        Check.equal("c0", at(o, 0), "getCup(0)");
        Check.equal("c1", at(o, 1), "getCup(1)");
    }
    static void testAddFirst() {
        Order o = order(300, 200);
        o.addFirst(new Cup("first", 100));
        Check.equal(3, o.count(), "count() after addFirst");
        Check.equal("first", at(o, 0), "getCup(0) after addFirst");
        Check.equal("c0", at(o, 1), "getCup(1) after addFirst");
    }
    static void testChange() {
        Order o = order(300, 200, 100);
        o.change(1, new Cup("new", 400));
        Check.equal(3, o.count(), "count() after change");
        Check.equal("new", at(o, 1), "getCup(1) after change");
    }
    static void testCancel() {
        Order o = order(300, 200, 100);
        Cup gone = o.cancel(1);
        Check.equal("c1", gone == null ? "null" : gone.getFlavor(), "cancel(1) returns");
        Check.equal(2, o.count(), "count() after cancel");
        Check.equal("c2", at(o, 1), "getCup(1) after cancel(1)");
    }
    static void testTotal() { Check.equal(600, order(300, 200, 100).totalMl(), "totalMl()"); }
    static void testNumbered() { Check.equal("1. c0 300\n2. c1 200\n", order(300, 200).numbered(), "numbered()"); }
    static void testFind() {
        Order o = order(300, 200, 100);
        Check.equal(2, o.find(new String("c2")), "find(\"c2\")");
        Check.equal(-1, o.find("zzz"), "find(\"zzz\")");
    }
    static void testRemoveEmpty() {
        Order o = order(300, 0, 0, 200);
        o.removeEmpty();
        Check.equal(2, o.count(), "count() after removeEmpty on 300, 0, 0, 200");
        Check.equal("c3", at(o, 1), "getCup(1) after removeEmpty");
    }
    static void testReset() {
        int[] a = {5, 8, 3};
        FindBugs.reset(a);
        Check.equal(new int[]{0, 0, 0}, a, "after reset");
    }
    static void testRemoveOne() {
        ArrayList<Integer> n = new ArrayList<Integer>(Arrays.asList(5, 3, 1));
        FindBugs.removeOne(n);
        Check.equal(new ArrayList<Integer>(Arrays.asList(5, 3)), n, "after removeOne");
    }
    static void testLast() { Check.equal("Cy", FindBugs.last(new ArrayList<String>(Arrays.asList("Amy", "Bo", "Cy"))), "last"); }
}
`, true),
  ],
  labels: { testAdd: "TODO 1、3、4：加、數、看", testAddFirst: "TODO 2：插到最前面", testChange: "TODO 5：換掉一杯", testCancel: "TODO 6：取消一杯", testTotal: "TODO 7：總 ml", testNumbered: "TODO 8：加編號", testFind: "TODO 9：找口味", testRemoveEmpty: "TODO 10：刪空杯", testReset: "找錯 1：reset", testRemoveOne: "找錯 2：removeOne", testLast: "找錯 3：last" },
  hints: ["TODO 1 到 6 都只要一行：`cups.` 後面接 `add`、`size`、`get`、`set`、`remove`。", "TODO 6 可以直接 `return cups.remove(i);`，因為 `remove` 會回傳被刪掉的那杯。", "TODO 9 比口味要用 `equals`：`cups.get(i).getFlavor().equals(flavor)`", "TODO 10：`for (int i = cups.size() - 1; i >= 0; i--)`"],
  visualizations: [
    { type: "array-list", title: "ArrayList：按一個方法，看清單怎麼變" },
    { type: "array-algo", title: "邊走邊刪：為什麼要從後面？", algorithms: ["remove-forward", "remove-backward"] },
  ],
  blocks: [
    step("為什麼需要它", "read"),
    md("**需求 1**：一張訂單有 3 杯。可以寫 `Cup c1, c2, c3;`。那 30 杯呢？\n\n需要**一個名字管很多杯**，所以用 array。"),
    {
      type: "fill-table", id: "sh7-array", title: "只存了一杯，現在是什麼情況？", code: "Cup[] cups = new Cup[3];\ncups[0] = new Cup(\"tea\", 300);", marks: [1, 2],
      head: ["問", "答案"],
      rows: [["有幾個杯子", val("1")], ["`cups.length`", val("3")], ["`cups[1]`", val("null")]],
      explain: "`new Cup[3]` 是做出 3 個**格子**，不是 3 個杯子。沒放東西的格子是 `null`。",
    },
    md("**需求 2**：客人又加點第 4 杯。"),
    pick("sh7-full", "標記的這行會怎樣？", ["自動變成 4 格", "執行時越界"], 1, "array 做好後，長度不能變。數量會變，就改用 **ArrayList**。", "Cup[] cups = new Cup[3];\ncups[3] = new Cup(\"milk\", 200);", [2]),
    {
      type: "fill-table", id: "sh7-which", title: "用哪一個？", head: ["情況", "用"],
      rows: [
        ["一週 7 天的銷量", args("array", ["array", "ArrayList"])],
        ["會加點、會取消的訂單", args("ArrayList", ["array", "ArrayList"])],
      ],
    },
    step("怎麼加、怎麼刪", "read"),
    md("先猜清單會變怎樣，再按。看三件事：**收什麼、回傳什麼、後面的有沒有移動**。"),
    viz(0),
    step("寫 Order", "code"),
    md(`打開 \`Order.java\`，寫 **TODO 1 到 6**。每一個都只要一行。先用中文說要做什麼，再寫。\n\n| 需求 | 先想 |\n| --- | --- |\n| 1 客人點一杯 | 加在哪裡？ |\n| 2 這杯要最先做 | 後面的會怎樣？ |\n| 3 總共幾杯 | 回傳什麼型別？ |\n| 4 看第 i 杯 | 清單會變少嗎？ |\n| 5 換口味 | 數量會變嗎？ |\n| 6 取消 | 後面的位置會怎樣？ |`),
    pick("sh7-nonew", "如果欄位少了 `= new ArrayList<Cup>()`，加第一杯時會怎樣？", ["正常加入", "NullPointerException"], 1, "`cups` 是 `null`，根本沒有清單。這和做杯子要 `new` 是同一件事。", "private ArrayList<Cup> cups;", [1]),
    step("走過每一杯", "code"),
    md("先問一句：**我需要知道位置嗎？** 不需要用 for-each，需要用 for。\n\n```java\nfor (Cup c : cups) { ... c.getMl() ... }\n\nfor (int i = 0; i < cups.size(); i++) { ... cups.get(i) ... }\n```\n\n寫 **TODO 7、8、9**。"),
    step("邊走邊刪", "code"),
    md("空杯要全部刪掉。先看從前面刪會發生什麼事，再寫 **TODO 10**。"),
    viz(1),
    step("看 signature", "read"),
    {
      type: "fill-table", id: "sh7-sig", title: "每一題都從 [Amy, Bo, Cy] 重新開始", code: "ArrayList<String> names;   // [Amy, Bo, Cy]",
      head: ["呼叫", "收什麼型別", "回傳型別", "之後的清單"],
      rows: ([
        ["names.add(\"Di\")", "String", "boolean", "Amy, Bo, Cy, Di"],
        ["names.add(1, \"Di\")", "int, String", "void", "Amy, Di, Bo, Cy"],
        ["names.set(1, \"Di\")", "int, String", "String", "Amy, Di, Cy"],
        ["names.get(1)", "int", "String", "Amy, Bo, Cy"],
        ["names.remove(1)", "int", "String", "Amy, Cy"],
        ["names.remove(\"Bo\")", "Object", "boolean", "Amy, Cy"],
      ]).map(([call, a, b, c]) => ["`" + call + "`", args(a, a === "Object" ? ["int", "Object", "int, String"] : a === "String" ? ["int", "String", "int, String"] : ["int", "String", "int, String"]), type(b), val(c, `[${c}]`)]),
      explain: "`remove` 有兩個版本：給 `int` 是**位置**，回傳被刪的東西；給物件是**內容**，回傳有沒有刪到。這就是 overloading。",
    },
    {
      type: "fill-table", id: "sh7-compare", title: "同樣的需求，array 和 ArrayList 怎麼寫？", head: ["需求", "array：a", "ArrayList：list"],
      rows: [
        ["有幾個", val("a.length"), val("list.size()")],
        ["看位置 i", val("a[i]"), val("list.get(i)")],
        ["位置 i 換成 x", val("a[i] = x"), val("list.set(i, x)")],
        ["最後一個", val("a[a.length - 1]"), val("list.get(list.size() - 1)")],
        ["加一個 x", "沒有方法，長度固定", val("list.add(x)")],
      ],
    },
    step("找錯", "code"),
    md(`打開 \`FindBugs.java\`，每個方法只有 **1 個錯**。${CHECK}`),
    step("小點", "read"),
    md(r`| 看到 | 記住 |
| --- | --- |
| ${"`a.length`"}、${"`s.length()`"}、${"`list.size()`"} | array 沒括號，String 有括號，ArrayList 換名字 |
| ${"`new int[3]`"} | 三格都是 0 |
| ${"`{5, 8, 3}`"} | 直接給內容的寫法 |
| ${"`ArrayList<Integer>`"} | 不能寫 ${"`ArrayList<int>`"} |
| ${"`list.get(i)`"}、${"`s.indexOf(x)`"} | 給位置拿東西、給東西拿位置 |
| for-each 裡刪東西 | 可能出錯，不要這樣做 |
| 平行陣列 | 兩個 array 靠同一個位置對應，容易亂；改用 class |`),
  ],
});

// ---------- 8 ----------
const l8 = lesson(8, {
  title: "找資料、排名次",
  need: "四天的銷量，要找最高、找某個數字、由小排到大。",
  goal: "Say what the array looks like after each round of a search or sort.",
  techniques: ["max", "linear search", "binary search", "selection sort", "insertion sort"],
  main: "Search", test: "SearchTest",
  files: [
    file("Search.java", r`
import java.util.Arrays;

public class Search {

    static int max(int[] a) {
        // TODO 1：宣告 int max，先存 a[0]
        // TODO 2：用 for-each 走一遍，x 比 max 大就更新 max
        // TODO 3：回傳 max
        return 0;
    }

    static int find(int[] a, int target) {
        // TODO 4：從頭找，a[i] 等於 target 就回傳 i
        // TODO 5：全部看完都沒有，才回傳 -1
        return 0;
    }

    static void selectionSort(int[] a) {
        for (int i = 0; i < a.length - 1; i++) {
            int min = i;
            for (int j = i + 1; j < a.length; j++) {
                // TODO 6：a[j] 比 a[min] 小，就把 min 改成 j

            }
            // TODO 7：用 int temp 交換 a[i] 和 a[min]

        }
    }

    public static void main(String[] args) {
        int[] q = {6, 3, 8, 1};
        System.out.println(max(q));
        System.out.println(find(q, 8));
        selectionSort(q);
        System.out.println(Arrays.toString(q));
    }
}
`),
    file("FindBugs.java", r`
/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. warmest({-5, -2, -9}) 應該是 -2，卻得到 0
    static int warmest(int[] a) {
        int max = 0;
        for (int x : a) {
            if (x > max) { max = x; }
        }
        return max;
    }

    // 2. 交換後應該是 {1, 6}，卻變成 {1, 1}
    static void swapFirstTwo(int[] a) {
        a[0] = a[1];
        a[1] = a[0];
    }

    // 3. binary search：在 {1, 3, 6, 8} 找 8 應該是 3，卻得到 -1
    static int binarySearch(int[] a, int target) {
        int lo = 0;
        int hi = a.length - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] == target) { return mid; }
            if (a[mid] < target) { lo = mid + 1; }
            else { hi = mid - 1; }
        }
        return -1;
    }
}
`),
    file("SearchTest.java", r`
import tutor.Check;

public class SearchTest {
    static void testMax() {
        Check.equal(8, Search.max(new int[]{6, 3, 8, 1}), "max({6, 3, 8, 1})");
        Check.equal(-2, Search.max(new int[]{-5, -2, -9}), "max({-5, -2, -9})");
    }
    static void testFind() {
        Check.equal(2, Search.find(new int[]{6, 3, 8, 1}, 8), "find 8");
        Check.equal(-1, Search.find(new int[]{6, 3, 8, 1}, 5), "find 5");
    }
    static void testSort() {
        int[] a = {6, 3, 8, 1};
        Search.selectionSort(a);
        Check.equal(new int[]{1, 3, 6, 8}, a, "after selectionSort");
        int[] b = {5, 4, 3, 2, 1};
        Search.selectionSort(b);
        Check.equal(new int[]{1, 2, 3, 4, 5}, b, "after selectionSort");
    }
    static void testWarmest() { Check.equal(-2, FindBugs.warmest(new int[]{-5, -2, -9}), "warmest({-5, -2, -9})"); }
    static void testSwap() {
        int[] a = {6, 1};
        FindBugs.swapFirstTwo(a);
        Check.equal(new int[]{1, 6}, a, "after swapFirstTwo");
    }
    static void testBinary() {
        int[] a = {1, 3, 6, 8};
        for (int i = 0; i < a.length; i++) Check.equal(i, FindBugs.binarySearch(a, a[i]), "binarySearch for " + a[i]);
        Check.equal(-1, FindBugs.binarySearch(a, 5), "binarySearch for 5");
    }
}
`, true),
  ],
  labels: { testMax: "TODO 1–3：找最大", testFind: "TODO 4、5：找位置", testSort: "TODO 6、7：選擇排序", testWarmest: "找錯 1：warmest", testSwap: "找錯 2：swapFirstTwo", testBinary: "找錯 3：binarySearch" },
  hints: ["`max` 先放第一個，不要放 0。", "`return -1` 要放在迴圈外面。", "交換要三行：`int temp = a[i]; a[i] = a[min]; a[min] = temp;`", "`lo` 等於 `hi` 時，還有一格沒看。"],
  visualizations: [
    { type: "array-algo", title: "找資料", algorithms: ["max", "find", "binary"] },
    { type: "array-algo", title: "排序", algorithms: ["selection", "insertion"] },
  ],
  blocks: [
    step("看怎麼找", "read"),
    md("一直問同一個問題：**每一步後，剩下哪些要看？** 數字可以自己改。"),
    viz(0),
    {
      type: "fill-table", id: "sh8-binary", title: "Binary search：在 1, 3, 6, 8 找 8，中間位置用 (lo + hi) / 2", head: ["第幾次看", "lo", "hi", "mid"],
      rows: [["1", val("0"), val("3"), val("1")], ["2", val("2"), val("3"), val("2")], ["3", val("3"), val("3"), val("3")]],
      explain: "第一次看到 3，太小，左半邊全部丟掉，所以 `lo` 變成 `mid + 1`。",
    },
    pick("sh8-sorted", "為什麼 binary search 一定要先排好？", ["不然會越界", "不然不知道要丟掉哪一半", "不然數字會重複"], 1, "中間太小，就丟掉左邊。這只有在左邊都更小的時候才對。"),
    step("看怎麼排", "read"),
    md("先自己猜下一步的陣列，再按下一步。"),
    viz(1),
    {
      type: "fill-table", id: "sh8-selection", title: "選擇排序：6, 3, 8, 1，每一輪結束後", head: ["第幾輪", "陣列", "前面幾個確定了"],
      rows: [["1", val("1, 3, 8, 6"), val("1")], ["2", val("1, 3, 8, 6"), val("2")], ["3", val("1, 3, 6, 8"), val("4", "3")]],
      explain: "第 3 輪結束，前 3 個確定，剩下的那一個一定也對，所以 4 個都確定了。",
    },
    {
      type: "fill-table", id: "sh8-insertion", title: "插入排序：6, 3, 8, 1，每一輪結束後", head: ["第幾輪", "拿起哪個", "陣列"],
      rows: [["1", val("3"), val("3, 6, 8, 1")], ["2", val("8"), val("3, 6, 8, 1")], ["3", val("1"), val("1, 3, 6, 8")]],
      explain: "左邊每一輪都是排好的，但位置還會變：1 一進來，大家都往右移。",
    },
    step("先寫", "code"),
    md(`打開 \`Search.java\`，寫 **TODO 1 到 7**。選擇排序的骨架已經給你了，只要補兩個地方。${CHECK}`),
    step("找錯", "code"),
    md(`打開 \`FindBugs.java\`，每個方法只有 **1 個錯**。${CHECK}`),
    step("小點", "read"),
    md(r`| 看到 | 記住 |
| --- | --- |
| linear search | 一個一個看，不用先排序 |
| binary search | 每次少一半，要先排序 |
| 選擇排序 | 前面每輪多一個「確定的」 |
| 插入排序 | 左邊每輪都排好，但位置還可能再變 |`),
  ],
});

// ---------- 9 ----------
const l9 = lesson(9, {
  title: "兩間店、三天的銷量",
  need: "每列是一間店，每欄是一天。算全部、一間店、一天的總和。",
  goal: "Read the type of g, g[i] and g[i][j], and loop over rows or columns.",
  techniques: ["2D types", "row-major traversal", "row and column sums"],
  main: "Sales", test: "SalesTest",
  files: [
    file("Sales.java", r`
public class Sales {

    // 全部加總
    static int total(int[][] g) {
        int sum = 0;
        // TODO 1：外圈 i 走每一列：i < g.length
        // TODO 2：內圈 j 走這一列的每一格：j < g[i].length，加上 g[i][j]

        return sum;
    }

    // 第 row 列的總和（一間店）：只有 j 在動
    static int rowSum(int[][] g, int row) {
        int sum = 0;
        // TODO 3

        return sum;
    }

    // 第 col 欄的總和（一天）：只有 i 在動
    static int colSum(int[][] g, int col) {
        int sum = 0;
        // TODO 4

        return sum;
    }

    public static void main(String[] args) {
        int[][] g = {
            {5, 8, 3},
            {4, 6, 7}
        };
        System.out.println(total(g));
        System.out.println(rowSum(g, 1));
        System.out.println(colSum(g, 0));
    }
}
`),
    file("FindBugs.java", r`
public class FindBugs {

    // 應該得到 "583467"，卻越界。列和欄反了。
    static String flat(int[][] g) {
        String r = "";
        for (int i = 0; i < g[0].length; i++) {
            for (int j = 0; j < g.length; j++) {
                r = r + g[i][j];
            }
        }
        return r;
    }
}
`),
    file("SalesTest.java", r`
import tutor.Check;

public class SalesTest {
    static final int[][] G = {{5, 8, 3}, {4, 6, 7}};
    static void testTotal() { Check.equal(33, Sales.total(G), "total"); }
    static void testRow() {
        Check.equal(16, Sales.rowSum(G, 0), "rowSum(g, 0)");
        Check.equal(17, Sales.rowSum(G, 1), "rowSum(g, 1)");
    }
    static void testCol() {
        Check.equal(9, Sales.colSum(G, 0), "colSum(g, 0)");
        Check.equal(10, Sales.colSum(G, 2), "colSum(g, 2)");
    }
    static void testFlat() { Check.equal("583467", FindBugs.flat(G), "flat"); }
}
`, true),
  ],
  labels: { testTotal: "TODO 1、2：全部", testRow: "TODO 3：一列", testCol: "TODO 4：一欄", testFlat: "找錯：flat" },
  hints: ["外圈 `i` 是列，內圈 `j` 是欄，寫法永遠是 `g[i][j]`。", "一列的總和：列固定，寫 `g[row][j]`。", "一欄的總和：欄固定，寫 `g[i][col]`。"],
  visualizations: [
    { type: "traversal", title: "先走列，還是先走欄？", modes: ["row-major", "column-major", "enhanced-for"], rows: 2, cols: 3 },
    { type: "matrix-algo", title: "一列的總和、一欄的總和", algorithms: ["row-sum", "column-sum"] },
  ],
  blocks: [
    step("看型別", "read"),
    {
      type: "fill-table", id: "sh9-types", title: "每次拿掉一組 []，型別就變一次", code: "int[][] g = {\n    {5, 8, 3},   // 第 0 間店\n    {4, 6, 7}    // 第 1 間店\n};",
      head: ["code", "型別", "值"],
      rows: [
        ["`g`", args("int[][]", ["int", "int[]", "int[][]"]), "整張表"],
        ["`g[1]`", args("int[]", ["int", "int[]", "int[][]"]), val("{4, 6, 7}", "4, 6, 7", "[4, 6, 7]")],
        ["`g[1][2]`", args("int", ["int", "int[]", "int[][]"]), val("7")],
        ["`g.length`", args("int", ["int", "int[]", "int[][]"]), val("2")],
        ["`g[0].length`", args("int", ["int", "int[]", "int[][]"]), val("3")],
      ],
      explain: "`g` 是「裝列的陣列」，所以 `g.length` 是**幾列**。`g[0]` 是一列，所以 `g[0].length` 是**幾欄**。",
    },
    pick("sh9-each", "為什麼外圈的 `row` 是 `int[]`？", ["因為 `g` 裡面裝的就是一列一列的 `int[]`", "因為要加總"], 0, "for-each 每次拿出一個元素。`g` 的一個元素就是一整列。", "for (int[] row : g) {\n    for (int x : row) { ... }\n}", [1]),
    step("看怎麼走", "read"),
    md("看哪一個變數在動。"),
    viz(0),
    viz(1),
    step("先寫", "code"),
    md(`**需求**：每列是一間店，每欄是一天。\n\n打開 \`Sales.java\`，寫 **TODO 1 到 4**。${CHECK}`),
    step("找錯", "code"),
    md(`打開 \`FindBugs.java\`，修好迴圈的範圍。${CHECK}`),
    step("小點", "read"),
    md(r`| 看到 | 記住 |
| --- | --- |
| ${"`g[列][欄]`"} | 先列再欄 |
| ${"`new int[2][3]`"} | 2 列 3 欄，全是 0 |
| 外圈列、內圈欄 | 一列一列走（row-major） |
| 外圈欄、內圈列 | 一欄一欄走（column-major） |
| 圖片 | 就是像素排成的 2D array |`),
  ],
});

// ---------- 10 ----------
const l10 = lesson(10, {
  title: "熱飲多一個溫度",
  need: "熱飲也是杯子，只多一個溫度。不要整個重寫，再放回訂單。",
  goal: "Extend a class and predict which method runs.",
  techniques: ["extends and super", "overriding", "polymorphism", "equals(Object)"],
  main: "Main", test: "HotCupTest",
  files: [
    file("HotCup.java", r`
public class HotCup extends Cup {
    private int temp;

    public HotCup(String flavor, int ml, int temp) {
        // TODO 1：改成 super(flavor, ml);
        super("", 0);
        // TODO 2：把參數 temp 存進這個物件的 temp
    }

    // TODO 3：回傳 temp
    public int getTemp() {
        return 0;
    }

    // TODO 4：覆寫 label()，回傳 super.label() + " hot"

}
`),
    file("Cup.java", CUP.replace(/\}\n$/, r`
    // TODO 5：把下面這行換成三行：
    //   if (!(o instanceof Cup)) { return false; }
    //   Cup other = (Cup) o;
    //   return flavor.equals(other.flavor) && ml == other.ml;
    public boolean equals(Object o) {
        return this == o;
    }
}
`)),
    file("Tag.java", r`
/* 找錯：清單裡有一樣的 Tag，contains 卻說沒有。只有 1 個錯。 */
public class Tag {
    private String name;

    public Tag(String name) { this.name = name; }

    public boolean equals(Tag o) {
        if (!(o instanceof Tag)) { return false; }
        Tag other = (Tag) o;
        return name.equals(other.name);
    }
}
`),
    file("Order.java", r`
import java.util.ArrayList;

/** 第 7 關的訂單，一個字都沒改。 */
public class Order {
    private ArrayList<Cup> cups = new ArrayList<Cup>();

    public void addCup(Cup c) { cups.add(c); }

    public String all() {
        String r = "";
        for (Cup c : cups) {
            r += c.label() + "\n";
        }
        return r;
    }
}
`, true),
    file("Main.java", r`
public class Main {
    public static void main(String[] args) {
        Order o = new Order();
        o.addCup(new Cup("tea", 300));
        o.addCup(new HotCup("cocoa", 250, 60));
        System.out.print(o.all());
        System.out.println(new Cup("tea", 300).equals(new Cup("tea", 300)));
    }
}
`),
    file("HotCupTest.java", r`
import java.util.ArrayList;
import tutor.Check;

public class HotCupTest {
    static void testSuper() {
        HotCup h = new HotCup("cocoa", 250, 60);
        Check.equal("cocoa", h.getFlavor(), "getFlavor()");
        Check.equal(250, h.getMl(), "getMl()");
    }
    static void testTemp() { Check.equal(60, new HotCup("cocoa", 250, 60).getTemp(), "getTemp()"); }
    static void testLabel() {
        Cup x = new HotCup("cocoa", 250, 60);
        Check.equal("cocoa 250 hot", x.label(), "label()");
    }
    static void testOrder() {
        Order o = new Order();
        o.addCup(new Cup("tea", 300));
        o.addCup(new HotCup("cocoa", 250, 60));
        Check.equal("tea 300\ncocoa 250 hot\n", o.all(), "the whole order");
    }
    static void testEquals() {
        Cup a = new Cup("tea", 300);
        Check.isTrue(a.equals(new Cup(new String("tea"), 300)), "two cups of tea 300 should be equal");
        Check.isTrue(!a.equals(new Cup("tea", 200)), "tea 300 and tea 200 are not equal");
        Check.isTrue(!a.equals("tea 300"), "a Cup never equals a String");
    }
    static void testTag() {
        ArrayList<Tag> tags = new ArrayList<Tag>();
        tags.add(new Tag("new"));
        Check.isTrue(tags.contains(new Tag("new")), "contains(new Tag(\"new\")) should be true");
    }
}
`, true),
  ],
  labels: { testSuper: "TODO 1：super", testTemp: "TODO 2、3：temp", testLabel: "TODO 4：覆寫 label", testOrder: "放回訂單，Order 不用改", testEquals: "TODO 5：equals", testTag: "找錯：Tag" },
  hints: ["`super(flavor, ml);` 要在 constructor 的第一行。", "`public String label() { return super.label() + \" hot\"; }`", "`contains` 只會呼叫 `equals(Object)`。看看 `Tag` 的參數型別。"],
  visualizations: [{ type: "trace", title: "label() 會跑哪一個？", traceId: "hotcup-calls" }],
  blocks: [
    step("接著 Cup 往下寫", "code"),
    md("**需求**：熱飲也是杯子，只多一個溫度。不要整個重寫。\n\n打開 `HotCup.java`，寫 **TODO 1、2、3**。"),
    pick("sh10-inherit", "`HotCup` 沒寫 `getMl()`，可以用 `h.getMl()` 嗎？", ["可以，從 Cup 繼承來的", "不行，要自己寫"], 0, "`extends Cup` 就得到 `Cup` 的方法。"),
    step("同一個方法，不同結果", "code"),
    md("熱飲的 `label()` 後面要多一個 `hot`。寫 **TODO 4**，加在 `HotCup` 裡面。"),
    pick("sh10-over", "`HotCup` 重寫 `label()`，參數完全相同，這叫什麼？", ["overloading", "overriding"], 1, "overriding 是子類別換掉父類別的版本。overloading 是同名、**參數不同**，像第 5 關的三個 `price`。"),
    step("用 Cup 變數指向 HotCup", "read"),
    viz(0),
    {
      type: "fill-table", id: "sh10-poly", title: "可以編譯嗎？可以的話，跑誰的版本？", code: "Cup x = new HotCup(\"cocoa\", 250, 60);", marks: [1],
      head: ["code", "結果"],
      rows: [
        ["`x.label()`", args("跑 HotCup 的", ["跑 Cup 的", "跑 HotCup 的", "不能編譯"])],
        ["`x.getMl()`", args("跑 Cup 的", ["跑 Cup 的", "跑 HotCup 的", "不能編譯"])],
        ["`x.getTemp()`", args("不能編譯", ["跑 Cup 的", "跑 HotCup 的", "不能編譯"])],
        ["`HotCup h = new Cup(\"tea\", 300);`", args("不能編譯", ["可以", "不能編譯"])],
      ],
      explain: "**編譯**看宣告的型別：`x` 是 `Cup`，看不到 `getTemp()`。**執行**看真正的物件：物件是 `HotCup`，就用它覆寫的版本；它沒覆寫的，就用繼承來的。",
    },
    step("放回訂單", "code"),
    md(`打開 \`Order.java\` 看一下：它只認得 \`Cup\`，一個字都沒改。按 **▶ Run main**，看熱飲放進去會印出什麼。`),
    step("兩杯一樣嗎", "code"),
    md("`Cup` 沒寫 `equals` 時，只會比「是不是同一個物件」。照著註解寫 **TODO 5**。\n\n`instanceof` 讀成「**是不是這一種？**」就好，答案是 `true` 或 `false`。整段先當固定寫法，不用自己想出來。"),
    {
      type: "fill-table", id: "sh10-inst", title: "是不是這一種？（最多 3 分鐘，卡住就跳過）", code: "Cup t = new Cup(\"tea\", 300);\nCup x = new HotCup(\"cocoa\", 250, 60);", head: ["code", "結果"],
      rows: [
        ["`x instanceof HotCup`", args("true", ["true", "false"])],
        ["`t instanceof HotCup`", args("false", ["true", "false"])],
        ["`x instanceof Cup`", args("true", ["true", "false"])],
      ],
      explain: "熱飲也是杯子，所以最後一個是 `true`。",
    },
    step("找錯", "code"),
    md(`打開 \`Tag.java\`，只有 **1 個錯**，看 \`equals\` 的 signature。${CHECK}`),
    step("小點", "read"),
    md(r`| 看到 | 記住 |
| --- | --- |
| is-a、has-a | ${"`HotCup`"} 是一種 ${"`Cup`"}；${"`Order`"} 裡面有 ${"`Cup`"} |
| ${"`extends`"} | 一個 class 只能有一個父類別 |
| ${"`Object`"} | 所有 class 最上面的父類別 |
| ${"`@Override`"} | 請 Java 檢查是否真的覆寫到 |
| ${"`private`"} 欄位 | 子類別也不能直接用，要透過方法 |
| abstract method | 只有名字沒有內容，子類別要寫完 |
| interface | 一張「一定要會做什麼」的清單 |
| ${"`Comparable`"} | 規定要有 ${"`compareTo`"}，用來比先後 |
| ${"`toString()`"} | ${"`println(物件)`"} 時會自動呼叫 |

全部完成後，去**考點拼圖**把每一片嵌進去。`),
  ],
});

/** The cheat sheet lives in a ticket so it saves per account and works in live sessions like any lesson. */
const cheat: Ticket = {
  id: "SH-CS", slug: "cheatsheet", title: "考點拼圖", xp: 0, noCode: true,
  briefing: "填對就嵌進去，點開看例子。填錯和忘記的，會自動整理成要複習的清單。",
  objectives: [],
  learningGoal: { level: "medium", goal: "Recall every test point of Units 1–10 and collect the weak ones.", techniques: ["recall practice"] },
  blocks: [step("考點拼圖", "read"), { type: "cheatsheet" }],
  visualizations: [],
  task: { instructions: "", files: [file("Main.java", "public class Main {\n    public static void main(String[] args) { }\n}\n")], mainClass: "Main", testClass: "Main", testLabels: {}, hints: [] },
};

export const tickets: Ticket[] = [l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, cheat];

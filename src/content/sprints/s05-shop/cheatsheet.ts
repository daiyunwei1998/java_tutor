/**
 * The cheat sheet's puzzle pieces: one test point each. ▢ in `code` is the gap to fill.
 * `ex` is a complete example and `out` exactly what it prints (checked by tools/verify-cheatsheet.mjs):
 * - decl: classes / static methods the example needs, shown above it (Cup and HotCup are always available)
 * - err: "compile" when the example must not compile, or the exception it throws
 */
export type CheatCard = {
  id: string;
  /** 1–10 = the lesson it belongs to. */
  g: number;
  ask: string;
  code: string;
  a: string[];
  opts?: string[];
  decl?: string;
  ex: string;
  out?: string;
  err?: string;
  why: string;
};

export const CHEAT_GROUPS = ["變數與運算", "String 與 Math", "判斷", "迴圈", "方法", "class 與 object", "array 與 ArrayList", "搜尋與排序", "2D array", "繼承"];

/** Shared by the examples; the student wrote these in lessons 6 and 10. */
export const CHEAT_PRELUDE = `class Cup {
    private String flavor; private int ml; private static int made = 0;
    Cup(String flavor, int ml) { this.flavor = flavor; this.ml = ml; made++; }
    Cup(String flavor) { this(flavor, 500); }
    void drink(int n) { ml -= n; }
    int getMl() { return ml; }
    String getFlavor() { return flavor; }
    String label() { return flavor + " " + ml; }
    static int getMade() { return made; }
    public boolean equals(Object o) {
        if (!(o instanceof Cup)) { return false; }
        Cup other = (Cup) o;
        return flavor.equals(other.flavor) && ml == other.ml;
    }
}
class HotCup extends Cup {
    private int temp;
    HotCup(String flavor, int ml, int temp) { super(flavor, ml); this.temp = temp; }
    int getTemp() { return temp; }
    @Override String label() { return super.label() + " hot"; }
}`;

export const CHEAT_CARDS: CheatCard[] = [
  // ---------- 1 變數與運算 ----------
  { id: "assign", g: 1, ask: "`=` 先算哪一邊？", code: "x = x + 3;   // 先算 ▢", a: ["右邊"], opts: ["左邊", "右邊"], ex: `int x = 5;\nx = x + 3;\nSystem.out.println(x);`, out: "8", why: "右邊先算完得到 8，再存進左邊的 `x`。`=` 不是「等於」，是「存進去」。" },
  { id: "int-div", g: 1, ask: "int 除以 int 會得到？", code: "7 / 2   // ▢", a: ["3"], ex: `System.out.println(7 / 2);\nSystem.out.println(7 / 2.0);`, out: "3\n3.5", why: "兩邊都是 `int`，小數直接丟掉。只要有一邊是 `double`，結果就有小數。" },
  { id: "cast", g: 1, ask: "把 double 變成 int，丟掉小數", code: "int x = ▢ 94.9;", a: ["(int)"], ex: `int x = (int) 94.9;\nSystem.out.println(x);`, out: "94", why: "轉型是直接切掉小數，不是四捨五入。" },
  { id: "round", g: 1, ask: "四捨五入成 int", code: "int pay = (int) (after ▢);", a: ["+ 0.5"], ex: `double after = 94.5;\nint pay = (int) (after + 0.5);\nSystem.out.println(pay);`, out: "95", why: "先加 0.5 再切掉小數，正數就會四捨五入。" },
  { id: "mod", g: 1, ask: "取餘數", code: "17 ▢ 5   // 2", a: ["%"], ex: `System.out.println(17 % 5);\nSystem.out.println(8 % 2 == 0);`, out: "2\ntrue", why: "`n % 2 == 0` 就是偶數，這是最常考的用法。" },
  { id: "plus-assign", g: 1, ask: "x 加 3 再存回 x 的短寫法", code: "x ▢ 3;", a: ["+="], ex: `int x = 5;\nx += 3;\nSystem.out.println(x);`, out: "8", why: "等於 `x = x + 3`。`-=`、`*=`、`/=` 也一樣。" },
  { id: "post-inc", g: 1, ask: "m 是多少？", code: "int k = 5;\nint m = k++;   // m 是 ▢", a: ["5"], ex: `int k = 5;\nint m = k++;\nSystem.out.println(m + " " + k);`, out: "5 6", why: "`k++` 先把舊的值給出去，`k` 再加 1。單獨寫一行 `k++;` 時就只是加 1。" },
  { id: "final", g: 1, ask: "設定後不能再改", code: "▢ int MAX = 50;", a: ["final"], ex: `final int MAX = 50;\nMAX = 60;`, err: "compile", why: "`final` 的變數只能存一次，第二次就不能編譯。" },
  { id: "double-to-int", g: 1, ask: "這行可以編譯嗎？", code: "int i = 3.0;   // ▢", a: ["不行"], opts: ["可以", "不行"], ex: `int i = 3.0;`, err: "compile", why: "`double` 放不進 `int`，要寫 `(int) 3.0`。反過來 `double d = 3;` 可以。" },
  { id: "overflow", g: 1, ask: "int 超過最大值會變成？", code: "Integer.MAX_VALUE + 1   // ▢", a: ["負數"], opts: ["0", "負數", "不能編譯"], ex: `System.out.println(Integer.MAX_VALUE);\nSystem.out.println(Integer.MAX_VALUE + 1);`, out: "2147483647\n-2147483648", why: "`int` 的範圍有限，超過就繞回最小的負數，這叫 overflow。不會有錯誤訊息。" },
  { id: "println", g: 1, ask: "印出來並且換行", code: "System.out.▢(\"hi\");", a: ["println"], ex: `System.out.print("a");\nSystem.out.println("b");\nSystem.out.println("c");`, out: "ab\nc", why: "`print` 印完留在同一行，`println` 印完才換行。" },
  { id: "scanner", g: 1, ask: "從鍵盤讀一個整數", code: "Scanner in = new Scanner(System.in);\nint n = in.▢;", a: ["nextInt()"], ex: `Scanner in = new Scanner("42 tea");   // 用文字代替鍵盤\nint n = in.nextInt();\nString w = in.next();\nSystem.out.println(n + 1);\nSystem.out.println(w);`, out: "43\ntea", why: "`nextInt()` 讀整數，`next()` 讀一個字，`nextLine()` 讀一整行。" },

  // ---------- 2 String 與 Math ----------
  { id: "str-length", g: 2, ask: "String 有幾個字", code: "s.▢", a: ["length()"], ex: `String s = "Milk Tea";\nSystem.out.println(s.length());`, out: "8", why: "空白也算一個字。String 的 `length()` 有括號，array 的 `length` 沒有。" },
  { id: "index-of", g: 2, ask: "找 \"-\" 在第幾個位置", code: "int dash = s.▢(\"-\");", a: ["indexOf"], ex: `String s = "Tea-L";\nSystem.out.println(s.indexOf("-"));\nSystem.out.println(s.indexOf("x"));`, out: "3\n-1", why: "位置從 0 開始。收 `String`，回傳 `int`。" },
  { id: "index-none", g: 2, ask: "indexOf 找不到時回傳", code: "\"Tea\".indexOf(\"x\")   // ▢", a: ["-1"], ex: `if ("Tea".indexOf("x") == -1) {\n    System.out.println("not found");\n}`, out: "not found", why: "0 是「第一個位置」，所以找不到要用 -1。" },
  { id: "substring-end", g: 2, ask: "拿出 \"Milk\"", code: "\"Milk Tea\".substring(0, ▢)", a: ["4"], ex: `String s = "Milk Tea";\nSystem.out.println(s.substring(0, 4));\nSystem.out.println(s.substring(5));`, out: "Milk\nTea", why: "結尾的位置**不包含**，所以拿 0、1、2、3 要寫 4。只給一個數字就拿到最後。" },
  { id: "one-char", g: 2, ask: "拿出位置 i 的那一個字", code: "s.substring(i, ▢)", a: ["i + 1", "i+1"], ex: `String s = "tea";\nint i = 1;\nSystem.out.println(s.substring(i, i + 1));`, out: "e", why: "結尾不包含，所以只拿一個字就是 `i` 到 `i + 1`。" },
  { id: "str-immutable", g: 2, ask: "變大寫，並且留住結果", code: "▢ = name.toUpperCase();", a: ["name"], ex: `String name = "tea";\nname.toUpperCase();\nSystem.out.println(name);\nname = name.toUpperCase();\nSystem.out.println(name);`, out: "tea\nTEA", why: "String 從不改自己，方法會給你一個新的字串，要自己存起來。" },
  { id: "concat", g: 2, ask: "這樣接起來是什麼？", code: "\"a\" + 1 + 2   // ▢", a: ["\"a12\"", "a12"], ex: `System.out.println("a" + 1 + 2);\nSystem.out.println(1 + 2 + "a");`, out: "a12\n3a", why: "從左邊開始算。一碰到字串，後面就都用接的。" },
  { id: "escape", g: 2, ask: "字串裡面換行", code: "\"a▢b\"", a: ["\\n"], ex: `System.out.println("a\\nb");\nSystem.out.println("say \\"hi\\"");`, out: "a\nb\nsay \"hi\"", why: "`\\n` 是換行，`\\\"` 是雙引號，`\\\\` 是反斜線。" },
  { id: "compare-to", g: 2, ask: "apple 排在 banana 前面，所以結果是", code: "\"apple\".compareTo(\"banana\")   // ▢", a: ["負數"], opts: ["負數", "0", "正數"], ex: `System.out.println("apple".compareTo("banana") < 0);\nSystem.out.println("tea".compareTo("tea"));`, out: "true\n0", why: "負數：左邊排前面。0：一樣。正數：左邊排後面。" },
  { id: "random", g: 2, ask: "1 到 50 的亂數", code: "(int) (Math.random() * ▢) + 1", a: ["50"], ex: `int r = (int) (Math.random() * 50) + 1;\nSystem.out.println(r >= 1 && r <= 50);`, out: "true", why: "`Math.random()` 是 0 到快要 1。乘以「有幾個數」，切掉小數，再加「從幾開始」。" },
  { id: "pow", g: 2, ask: "Math.pow 回傳什麼型別？", code: "▢ p = Math.pow(2, 3);", a: ["double"], ex: `double p = Math.pow(2, 3);\nSystem.out.println(p);\nSystem.out.println(Math.sqrt(9));\nSystem.out.println(Math.abs(-4));`, out: "8.0\n3.0\n4", why: "`pow` 和 `sqrt` 都回傳 `double`。`Math` 不用 `new`，直接寫類別名稱。" },
  { id: "parse-int", g: 2, ask: "把文字 \"35\" 變成 int", code: "int n = Integer.▢(\"35\");", a: ["parseInt"], ex: `int n = Integer.parseInt("35");\nSystem.out.println(n + 1);\nSystem.out.println("35" + 1);`, out: "36\n351", why: "文字用 `+` 是接起來，變成 `int` 才能做加法。" },

  // ---------- 3 判斷 ----------
  { id: "str-equals", g: 3, ask: "比兩個字串的內容", code: "if (a.▢(b))", a: ["equals"], ex: `String a = new String("L");\nString b = new String("L");\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));`, out: "false\ntrue", why: "物件用 `==` 是問「是不是同一個物件」，用 `equals` 才是問「內容一不一樣」。" },
  { id: "eq-int", g: 3, ask: "比兩個 int 一不一樣", code: "if (x ▢ 5)", a: ["=="], ex: `int x = 5;\nif (x == 5) {\n    System.out.println("yes");\n}`, out: "yes", why: "一個 `=` 是存進去，兩個 `==` 才是比較。`int` 不是物件，沒有 `equals`。" },
  { id: "bool-assign", g: 3, ask: "不管 done 原本是什麼，這個 if 會？", code: "if (done = true)   // ▢", a: ["一定會進去"], opts: ["看 done 是什麼", "一定會進去", "不能編譯"], ex: `boolean done = false;\nif (done = true) {\n    System.out.println("in");\n}`, out: "in", why: "少一個 `=`，就變成把 `true` 存進去，結果也是 `true`。直接寫 `if (done)` 最安全。" },
  { id: "and", g: 3, ask: "兩個都要成立", code: "pay >= 100 ▢ member", a: ["&&"], ex: `int pay = 105;\nboolean member = false;\nSystem.out.println(pay >= 100 && member);\nSystem.out.println(pay >= 100 || member);`, out: "false\ntrue", why: "`&&` 兩個都要對，`||` 有一個對就好。" },
  { id: "null-check", g: 3, ask: "先確認 s 不是 null，再比內容", code: "s ▢ null && s.equals(\"L\")", a: ["!="], ex: `String s = null;\nSystem.out.println(s != null && s.equals("L"));`, out: "false", why: "左邊已經是 `false`，右邊就不會執行，所以不會出錯。順序反過來就會 `NullPointerException`。" },
  { id: "de-morgan", g: 3, ask: "把 ! 拆進去", code: "!(a && b)   等於   !a ▢ !b", a: ["||"], ex: `boolean a = true, b = false;\nSystem.out.println(!(a && b));\nSystem.out.println(!a || !b);`, out: "true\ntrue", why: "`!` 拆進去時，`&&` 要變 `||`，`||` 要變 `&&`。" },
  { id: "negate", g: 3, ask: "x > 5 的相反", code: "!(x > 5)   等於   x ▢ 5", a: ["<="], ex: `int x = 5;\nSystem.out.println(!(x > 5));\nSystem.out.println(x <= 5);`, out: "true\ntrue", why: "「大於」的相反要包含等於。最常漏掉的就是等於。" },
  { id: "else-if", g: 3, ask: "L 加 10，不是 L 才檢查 M", code: "if (size.equals(\"L\")) { pay += 10; }\n▢ (size.equals(\"M\")) { pay += 5; }", a: ["else if"], ex: `int score = 95;\nif (score >= 90) { System.out.println("A"); }\nelse if (score >= 80) { System.out.println("B"); }\nelse { System.out.println("C"); }`, out: "A", why: "由上往下，只走第一個成立的。如果全部寫成 `if`，95 分會同時印出 A 和 B。" },
  { id: "if-semi", g: 3, ask: "這行多了什麼？", code: "if (big)▢ { pay += 10; }   // 永遠會加", a: [";"], ex: `boolean big = false;\nint pay = 35;\nif (big); { pay += 10; }\nSystem.out.println(pay);`, out: "45", why: "分號讓 `if` 到此結束，後面的大括號變成一定會執行的程式。" },

  // ---------- 4 迴圈 ----------
  { id: "for-str", g: 4, ask: "走過字串的每一個位置", code: "for (int i = 0; i ▢ s.length(); i++)", a: ["<"], ex: `String s = "tea";\nfor (int i = 0; i < s.length(); i++) {\n    System.out.println(i + s.substring(i, i + 1));\n}`, out: "0t\n1e\n2a", why: "位置是 0 到長度減 1，所以用 `<`。寫成 `<=` 最後一次就會越界。" },
  { id: "for-1-to-n", g: 4, ask: "i 從 1 到 5，5 也要", code: "for (int i = 1; i ▢ 5; i++)", a: ["<="], ex: `int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n    sum += i;\n}\nSystem.out.println(sum);`, out: "15", why: "起點、條件、更新三個一起看。`i <= 5` 跑 5 次。" },
  { id: "while", g: 4, ask: "不知道要跑幾次，只知道何時停", code: "▢ (left > 0) {\n    left -= 30;\n}", a: ["while"], ex: `int left = 100, days = 0;\nwhile (left > 0) {\n    left -= 30;\n    days++;\n}\nSystem.out.println(days + " " + left);`, out: "4 -20", why: "迴圈裡一定要改變條件用到的變數，不然永遠不會停。" },
  { id: "nested", g: 4, ask: "外圈 3 次、內圈 4 次，總共幾次？", code: "// 內圈的程式會跑 ▢ 次", a: ["12"], ex: `int count = 0;\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 4; j++) {\n        count++;\n    }\n}\nSystem.out.println(count);`, out: "12", why: "外圈每走一步，內圈就重新跑完一輪，所以是 3 × 4。" },
  { id: "reverse", g: 4, ask: "把字串反過來", code: "String r = \"\";\nfor (...) {\n    r = s.substring(i, i + 1) + ▢;\n}", a: ["r"], ex: `String s = "tea";\nString r = "";\nfor (int i = 0; i < s.length(); i++) {\n    r = s.substring(i, i + 1) + r;\n}\nSystem.out.println(r);`, out: "aet", why: "新的字放**前面**就會反過來。放後面（`r + 字`）順序不變。" },
  { id: "sentinel", g: 4, ask: "讀到 -1 就停，-1 要加進總和嗎？", code: "while (n != -1) { ... }   // ▢", a: ["不要"], opts: ["要", "不要"], ex: `Scanner in = new Scanner("5 8 -1");\nint sum = 0;\nint n = in.nextInt();\nwhile (n != -1) {\n    sum += n;\n    n = in.nextInt();\n}\nSystem.out.println(sum);`, out: "13", why: "-1 只是「結束」的記號，叫 sentinel。先檢查，再加。" },

  // ---------- 5 方法 ----------
  { id: "return", g: 5, ask: "把算好的值交回去", code: "static int price(int qty) {\n    ▢ qty * 35;\n}", a: ["return"], decl: "static int price(int qty) {\n    return qty * 35;\n}", ex: `int p = price(3);\nSystem.out.println(p);`, out: "105", why: "`return` 把值交給呼叫的人，可以存起來再用。`println` 只是印在畫面上。" },
  { id: "void", g: 5, ask: "這個方法沒有回傳值", code: "static ▢ hello() {\n    System.out.println(\"hi\");\n}", a: ["void"], decl: "static void hello() {\n    System.out.println(\"hi\");\n}", ex: `hello();`, out: "hi", why: "`void` 方法不能寫 `int x = hello();`，因為沒有東西可以存。" },
  { id: "return-type", g: 5, ask: "qty * 35 * rate 有小數，回傳型別要寫", code: "static ▢ price(int qty, double rate)", a: ["double"], decl: "static double price(int qty, double rate) {\n    return qty * 35 * rate;\n}", ex: `System.out.println(price(2, 0.5));`, out: "35.0", why: "`int` 乘 `double` 是 `double`。signature 要讀三件事：收幾個、什麼型別、回傳什麼。" },
  { id: "overload", g: 5, ask: "方法同名，Java 靠什麼選？", code: "price(3)   price(2, 0.9)   price(\"L\")\n// 看 ▢", a: ["參數"], opts: ["參數", "回傳型別", "寫的順序"], decl: `static int price(int qty) { return qty * 35; }\nstatic double price(int qty, double rate) { return qty * 35 * rate; }\nstatic int price(String size) { return size.equals("L") ? 45 : 35; }`, ex: `System.out.println(price(3));\nSystem.out.println(price(2, 0.5));\nSystem.out.println(price("L"));`, out: "105\n35.0\n45", why: "看參數的數量、型別和順序，這叫 overloading。只改回傳型別不能編譯。" },
  { id: "copy", g: 5, ask: "呼叫完，x 是多少？", code: "static void addTen(int n) { n += 10; }\n\nint x = 5;\naddTen(x);   // x 是 ▢", a: ["5"], decl: "static void addTen(int n) { n += 10; }", ex: `int x = 5;\naddTen(x);\nSystem.out.println(x);`, out: "5", why: "方法拿到的是**複製**的值。改 `n` 不會改到外面的 `x`。" },
  { id: "early-return", g: 5, ask: "找東西的方法，return false 要放哪裡？", code: "for (...) {\n    if (找到) { return true; }\n}\nreturn false;   // 放在迴圈 ▢", a: ["外面"], opts: ["裡面", "外面"], decl: `static boolean hasA(String w) {\n    for (int i = 0; i < w.length(); i++) {\n        if (w.substring(i, i + 1).equals("a")) { return true; }\n    }\n    return false;\n}`, ex: `System.out.println(hasA("tea"));\nSystem.out.println(hasA("milk"));`, out: "true\nfalse", why: "全部看完都沒有，才能說沒有。放在迴圈裡面，看第一個就結束了。" },

  // ---------- 6 class 與 object ----------
  { id: "new", g: 6, ask: "用模板做出一個 object", code: "Cup a = ▢ Cup(\"tea\", 300);", a: ["new"], ex: `Cup a = new Cup("tea", 300);\nSystem.out.println(a.label());`, out: "tea 300", why: "`class` 是模板，`new` 才真的做出一個 object。`a` 是指向它的變數。" },
  { id: "ctor-name", g: 6, ask: "constructor 要叫什麼名字？", code: "class Cup {\n    ▢(String flavor, int ml) { ... }\n}", a: ["Cup"], decl: "class Box {\n    int size;\n    Box(int size) { this.size = size; }\n}", ex: `Box b = new Box(7);\nSystem.out.println(b.size);`, out: "7", why: "和 class 同名，而且**沒有**回傳型別，連 `void` 都不能寫。" },
  { id: "this", g: 6, ask: "把參數 ml 存進這個杯子的欄位 ml", code: "▢ = ml;", a: ["this.ml"], decl: "class Box {\n    int size;\n    Box(int size) { size = size; }   // 忘了寫 this\n}", ex: `Box b = new Box(7);\nSystem.out.println(b.size);`, out: "0", why: "同名時，沒寫 `this` 就是參數自己存給自己，欄位沒有動，還是 0。" },
  { id: "defaults", g: 6, ask: "沒設定的 String 欄位是什麼？", code: "class Cup { String flavor; }\n// new Cup().flavor 是 ▢", a: ["null"], decl: "class Plain {\n    String name;\n    int n;\n    boolean ok;\n}", ex: `Plain p = new Plain();\nSystem.out.println(p.name + " " + p.n + " " + p.ok);`, out: "null 0 false", why: "物件是 `null`，數字是 0，`boolean` 是 `false`。方法裡的區域變數沒有預設值，不設定就不能用。" },
  { id: "private", g: 6, ask: "不讓別的 class 直接改", code: "▢ int ml;", a: ["private"], ex: `Cup a = new Cup("tea", 300);\na.ml = 5;`, err: "compile", why: "`private` 只有自己的 class 能用。外面要看就用 `getMl()`，要改就用你提供的方法。" },
  { id: "alias", g: 6, ask: "這行做出幾個新杯子？", code: "Cup c = a;   // ▢ 個", a: ["0"], ex: `Cup a = new Cup("tea", 300);\nCup c = a;\nc.drink(100);\nSystem.out.println(a.getMl());`, out: "200", why: "沒有 `new` 就沒有新杯子。`a` 和 `c` 指向同一個，改一個，另一個也看得到。" },
  { id: "static-call", g: 6, ask: "呼叫 Cup 的 static 方法", code: "int n = ▢.getMade();", a: ["Cup"], ex: `Cup a = new Cup("tea", 300);\nCup b = new Cup("milk", 200);\nSystem.out.println(Cup.getMade());`, out: "2", why: "`static` 屬於整個 class，大家共用一份，所以用 class 的名字呼叫。" },
  { id: "this-call", g: 6, ask: "一個 constructor 呼叫另一個，容量預設 500", code: "Cup(String flavor) {\n    ▢(flavor, 500);\n}", a: ["this"], ex: `System.out.println(new Cup("juice").getMl());`, out: "500", why: "`this(...)` 是呼叫自己的另一個 constructor，要寫在第一行。" },
  { id: "default-ctor", g: 6, ask: "自己寫了 Cup(String, int) 後，new Cup() 可以用嗎？", code: "new Cup()   // ▢", a: ["不行"], opts: ["可以", "不行"], decl: "class Box {\n    Box(int size) { }\n}", ex: `Box b = new Box();`, err: "compile", why: "完全沒寫 constructor 時，Java 才會送一個空的。自己寫了就不送。" },

  // ---------- 7 array 與 ArrayList ----------
  { id: "new-array", g: 7, ask: "做出 3 格的 int 陣列", code: "int[] a = new ▢;", a: ["int[3]"], ex: `int[] a = new int[3];\na[0] = 5;\nSystem.out.println(a[0] + " " + a[1]);`, out: "5 0", why: "沒存過的格子是 0。物件的陣列則是 `null`，要自己 `new` 進去。" },
  { id: "arr-length", g: 7, ask: "array 有幾格", code: "a.▢", a: ["length"], ex: `int[] a = {5, 8, 3};\nSystem.out.println(a.length);`, out: "3", why: "array 沒有括號：`a.length`。String 有括號：`s.length()`。ArrayList 換名字：`list.size()`。" },
  { id: "arr-last", g: 7, ask: "array 的最後一格", code: "a[▢]", a: ["a.length - 1"], ex: `int[] a = {5, 8, 3};\nSystem.out.println(a[a.length - 1]);\nSystem.out.println(a[a.length]);`, err: "ArrayIndexOutOfBoundsException", why: "位置從 0 開始，最後一個是長度減 1。`a[a.length]` 會越界。" },
  { id: "arr-or-list", g: 7, ask: "訂單會一直加點、取消，用哪個？", code: "// 數量會變，用 ▢", a: ["ArrayList"], opts: ["array", "ArrayList"], ex: `ArrayList<String> list = new ArrayList<String>();\nlist.add("tea");\nlist.add("milk");\nlist.remove(0);\nSystem.out.println(list);`, out: "[milk]", why: "array 做好後長度固定；ArrayList 可以加也可以刪。" },
  { id: "list-type", g: 7, ask: "裝整數的 ArrayList", code: "ArrayList<▢> nums = new ArrayList<▢>();", a: ["Integer"], ex: `ArrayList<Integer> nums = new ArrayList<Integer>();\nnums.add(5);\nint x = nums.get(0);\nSystem.out.println(x);`, out: "5", why: "`<>` 裡只能放 class，所以是 `Integer`，不能寫 `int`。放進去、拿出來時 Java 會自動轉換。" },
  { id: "list-null", g: 7, ask: "欄位只宣告沒有 new，第一次 add 會？", code: "private ArrayList<Cup> cups;\ncups.add(c);   // ▢", a: ["NullPointerException"], opts: ["正常加入", "NullPointerException", "不能編譯"], decl: "class Bag {\n    ArrayList<String> items;\n}", ex: `Bag b = new Bag();\nb.items.add("tea");`, err: "NullPointerException", why: "只有變數、沒有清單。要寫 `= new ArrayList<Cup>()`。" },
  { id: "list-add", g: 7, ask: "加在最後面", code: "cups.▢(c);", a: ["add"], ex: `ArrayList<String> list = new ArrayList<String>(List.of("Amy", "Bo"));\nSystem.out.println(list.add("Di"));\nSystem.out.println(list);`, out: "true\n[Amy, Bo, Di]", why: "`add(東西)` 回傳 `true`，通常不用理它。" },
  { id: "list-add-index", g: 7, ask: "插到最前面，後面的往後移", code: "cups.add(▢, c);", a: ["0"], ex: `ArrayList<String> list = new ArrayList<String>(List.of("Amy", "Bo"));\nlist.add(1, "Di");\nSystem.out.println(list);`, out: "[Amy, Di, Bo]", why: "`add(位置, 東西)`：**位置在前**。數量多一個，後面的都往後移一格。" },
  { id: "list-size", g: 7, ask: "ArrayList 有幾個", code: "cups.▢", a: ["size()"], ex: `ArrayList<String> list = new ArrayList<String>(List.of("Amy", "Bo"));\nSystem.out.println(list.size());\nSystem.out.println(list.get(list.size() - 1));`, out: "2\nBo", why: "最後一個的位置是 `size() - 1`。" },
  { id: "list-get", g: 7, ask: "看位置 i 的那一個", code: "Cup c = cups.▢;", a: ["get(i)"], ex: `ArrayList<String> list = new ArrayList<String>(List.of("Amy", "Bo"));\nSystem.out.println(list.get(1));\nSystem.out.println(list);`, out: "Bo\n[Amy, Bo]", why: "給位置，拿東西。只是看，清單不會變。ArrayList 不能寫 `cups[i]`。" },
  { id: "list-set", g: 7, ask: "把位置 1 換成 c，數量不變", code: "cups.▢(1, c);", a: ["set"], ex: `ArrayList<String> list = new ArrayList<String>(List.of("Amy", "Bo", "Cy"));\nSystem.out.println(list.set(1, "Di"));\nSystem.out.println(list);`, out: "Bo\n[Amy, Di, Cy]", why: "`set` 是換掉，回傳舊的那個。`add` 是多一個。" },
  { id: "list-remove", g: 7, ask: "刪掉位置 i，後面的往前補", code: "Cup old = cups.▢;", a: ["remove(i)"], ex: `ArrayList<String> list = new ArrayList<String>(List.of("Amy", "Bo", "Cy"));\nSystem.out.println(list.remove(1));\nSystem.out.println(list);`, out: "Bo\n[Amy, Cy]", why: "給 `int` 就是位置，回傳被刪掉的東西。" },
  { id: "list-remove-obj", g: 7, ask: "list.remove(\"Bo\") 回傳什麼型別？", code: "▢ ok = list.remove(\"Bo\");", a: ["boolean"], ex: `ArrayList<String> list = new ArrayList<String>(List.of("Amy", "Bo"));\nSystem.out.println(list.remove("Bo"));\nSystem.out.println(list.remove("Zoe"));`, out: "true\nfalse", why: "給物件就是照內容刪，回傳有沒有刪到。這是 overloading：同名，收的東西不同。" },
  { id: "remove-int", g: 7, ask: "[5, 3, 1] 要刪掉「數字 1」", code: "nums.remove(Integer.▢(1));", a: ["valueOf"], ex: `ArrayList<Integer> a = new ArrayList<Integer>(List.of(5, 3, 1));\na.remove(1);\nSystem.out.println(a);\nArrayList<Integer> b = new ArrayList<Integer>(List.of(5, 3, 1));\nb.remove(Integer.valueOf(1));\nSystem.out.println(b);`, out: "[5, 1]\n[5, 3]", why: "`remove(1)` 收 `int`，會刪掉位置 1。包成 `Integer` 物件，才會照內容刪。" },
  { id: "for-each", g: 7, ask: "一杯一杯拿出來看", code: "for (Cup c ▢ cups)", a: [":"], ex: `int[] a = {5, 8, 3};\nint sum = 0;\nfor (int x : a) {\n    sum += x;\n}\nSystem.out.println(sum);`, out: "16", why: "讀成「cups 裡的每一個 c」。array 和 ArrayList 都能用。" },
  { id: "for-or-each", g: 7, ask: "要印出「第幾杯」，用哪個？", code: "// 需要位置，用 ▢", a: ["for"], opts: ["for", "for-each"], ex: `String[] a = {"tea", "milk"};\nfor (int i = 0; i < a.length; i++) {\n    System.out.println((i + 1) + ". " + a[i]);\n}`, out: "1. tea\n2. milk", why: "先問：我需要知道位置嗎？要編號、要換掉、要刪除都需要位置，用 `for`；只是看，用 for-each。" },
  { id: "each-copy", g: 7, ask: "跑完後 a[0] 是多少？", code: "int[] a = {5, 8, 3};\nfor (int x : a) { x = 0; }\n// a[0] 是 ▢", a: ["5"], ex: `int[] a = {5, 8, 3};\nfor (int x : a) { x = 0; }\nSystem.out.println(a[0]);\nfor (int i = 0; i < a.length; i++) { a[i] = 0; }\nSystem.out.println(a[0]);`, out: "5\n0", why: "`x` 是複製出來的值，改它不會改到陣列。要改就用 `a[i] = 0`。" },
  { id: "remove-back", g: 7, ask: "邊走邊刪，要從哪裡開始？", code: "for (int i = ▢; i >= 0; i--)", a: ["list.size() - 1", "cups.size() - 1"], ex: `ArrayList<Integer> list = new ArrayList<Integer>(List.of(300, 0, 0, 200));\nfor (int i = list.size() - 1; i >= 0; i--) {\n    if (list.get(i) == 0) { list.remove(i); }\n}\nSystem.out.println(list);`, out: "[300, 200]", why: "從前面刪，後面的會往前補，`i` 又加 1，就跳過一個。從後面刪不會漏。" },

  // ---------- 8 搜尋與排序 ----------
  { id: "max-init", g: 8, ask: "找最大值，max 一開始放什麼？", code: "int max = ▢;", a: ["a[0]"], ex: `int[] a = {-5, -2, -9};\nint max = a[0];\nfor (int x : a) {\n    if (x > max) { max = x; }\n}\nSystem.out.println(max);`, out: "-2", why: "放 0 的話，全部是負數時就會答錯。放第一個一定安全。" },
  { id: "not-found", g: 8, ask: "找不到時，照慣例回傳", code: "return ▢;", a: ["-1"], decl: `static int find(int[] a, int target) {\n    for (int i = 0; i < a.length; i++) {\n        if (a[i] == target) { return i; }\n    }\n    return -1;\n}`, ex: `int[] a = {6, 3, 8, 1};\nSystem.out.println(find(a, 8));\nSystem.out.println(find(a, 5));`, out: "2\n-1", why: "-1 不可能是位置，所以代表「沒有」。要等全部看完才能回傳。" },
  { id: "binary-sorted", g: 8, ask: "binary search 之前，陣列一定要先", code: "// 一定要先 ▢", a: ["排好"], opts: ["排好", "反過來", "刪掉重複的"], ex: `int[] a = {1, 3, 6, 8};\nSystem.out.println(Arrays.binarySearch(a, 6));`, out: "2", why: "沒排好，就不知道要丟掉哪一半。" },
  { id: "binary-mid", g: 8, ask: "binary search 的中間位置", code: "int mid = ▢;", a: ["(lo + hi) / 2", "lo + (hi - lo) / 2"], ex: `int[] a = {1, 3, 6, 8};\nint lo = 0, hi = a.length - 1;\nwhile (lo <= hi) {\n    int mid = (lo + hi) / 2;\n    System.out.println(mid);\n    if (a[mid] == 8) { break; }\n    if (a[mid] < 8) { lo = mid + 1; }\n    else { hi = mid - 1; }\n}`, out: "1\n2\n3", why: "太小就丟掉左半邊（`lo = mid + 1`），太大就丟掉右半邊（`hi = mid - 1`）。" },
  { id: "swap", g: 8, ask: "交換兩格，先存起來", code: "int temp = a[i];\na[i] = a[j];\na[j] = ▢;", a: ["temp"], ex: `int[] a = {6, 1};\nint temp = a[0];\na[0] = a[1];\na[1] = temp;\nSystem.out.println(a[0] + " " + a[1]);`, out: "1 6", why: "沒有先存，第一格的值會被蓋掉，最後兩格都一樣。" },
  { id: "selection", g: 8, ask: "每一輪找出剩下最小的，換到前面", code: "// 這是 ▢ 排序", a: ["選擇"], opts: ["選擇", "插入"], ex: `int[] a = {6, 3, 8, 1};\nfor (int i = 0; i < a.length - 1; i++) {\n    int min = i;\n    for (int j = i + 1; j < a.length; j++) {\n        if (a[j] < a[min]) { min = j; }\n    }\n    int temp = a[i];\n    a[i] = a[min];\n    a[min] = temp;\n    System.out.println(Arrays.toString(a));\n}`, out: "[1, 3, 8, 6]\n[1, 3, 8, 6]\n[1, 3, 6, 8]", why: "第 k 輪結束，前 k 個就確定了，不會再動。" },
  { id: "insertion", g: 8, ask: "每一輪拿下一個，插進左邊排好的", code: "// 這是 ▢ 排序", a: ["插入"], opts: ["選擇", "插入"], ex: `int[] a = {6, 3, 8, 1};\nfor (int i = 1; i < a.length; i++) {\n    int x = a[i];\n    int j = i - 1;\n    while (j >= 0 && a[j] > x) {\n        a[j + 1] = a[j];\n        j--;\n    }\n    a[j + 1] = x;\n    System.out.println(Arrays.toString(a));\n}`, out: "[3, 6, 8, 1]\n[3, 6, 8, 1]\n[1, 3, 6, 8]", why: "左邊每輪都是排好的，但位置還可能再變，因為更小的會插進來。" },

  // ---------- 9 2D array ----------
  { id: "rows", g: 9, ask: "2D array 有幾列", code: "g.▢", a: ["length"], ex: `int[][] g = {{5, 8, 3}, {4, 6, 7}};\nSystem.out.println(g.length);\nSystem.out.println(g[0].length);`, out: "2\n3", why: "`g` 是「裝列的陣列」，所以 `g.length` 是列數。一列有幾格是 `g[0].length`。" },
  { id: "cols", g: 9, ask: "2D array 有幾欄", code: "▢.length", a: ["g[0]"], ex: `int[][] g = new int[2][3];\nSystem.out.println(g[0].length);\nSystem.out.println(g[1][2]);`, out: "3\n0", why: "先拿出一列，再問它有幾格。`new int[2][3]` 是 2 列 3 欄，全是 0。" },
  { id: "cell", g: 9, ask: "第 1 列、第 2 欄的那一格", code: "g▢", a: ["[1][2]"], ex: `int[][] g = {{5, 8, 3}, {4, 6, 7}};\nSystem.out.println(g[1][2]);`, out: "7", why: "先列再欄，都從 0 開始。" },
  { id: "row-type", g: 9, ask: "g[1] 是什麼型別？", code: "▢ row = g[1];", a: ["int[]"], ex: `int[][] g = {{5, 8, 3}, {4, 6, 7}};\nint[] row = g[1];\nSystem.out.println(row[0] + " " + row.length);`, out: "4 3", why: "拿掉一組 `[]`：`g` 是 `int[][]`，`g[1]` 是 `int[]`，`g[1][0]` 是 `int`。" },
  { id: "each-2d", g: 9, ask: "for-each 走 2D，外圈的型別", code: "for (▢ row : g) {\n    for (int x : row) { sum += x; }\n}", a: ["int[]"], ex: `int[][] g = {{5, 8, 3}, {4, 6, 7}};\nint sum = 0;\nfor (int[] row : g) {\n    for (int x : row) { sum += x; }\n}\nSystem.out.println(sum);`, out: "33", why: "外圈每次拿到一整列，一列就是一個 `int[]`。" },
  { id: "col-sum", g: 9, ask: "加總第 0 欄，哪一個在動？", code: "for (int i = 0; i < g.length; i++) {\n    sum += g▢;\n}", a: ["[i][0]"], ex: `int[][] g = {{5, 8, 3}, {4, 6, 7}};\nint col = 0;\nfor (int i = 0; i < g.length; i++) { col += g[i][0]; }\nint row = 0;\nfor (int j = 0; j < g[1].length; j++) { row += g[1][j]; }\nSystem.out.println(col + " " + row);`, out: "9 17", why: "固定一欄，就是列在動；固定一列，就是欄在動。" },

  // ---------- 10 繼承 ----------
  { id: "extends", g: 10, ask: "HotCup 是一種 Cup", code: "class HotCup ▢ Cup", a: ["extends"], ex: `HotCup h = new HotCup("cocoa", 250, 60);\nSystem.out.println(h.getMl());\nSystem.out.println(h.getTemp());`, out: "250\n60", why: "`HotCup` 沒寫 `getMl()`，但從 `Cup` 繼承到了。一個 class 只能 `extends` 一個。" },
  { id: "super-ctor", g: 10, ask: "先設定好 Cup 的部分", code: "HotCup(String flavor, int ml, int temp) {\n    ▢(flavor, ml);\n    this.temp = temp;\n}", a: ["super"], ex: `HotCup h = new HotCup("cocoa", 250, 60);\nSystem.out.println(h.getFlavor());`, out: "cocoa", why: "`super(...)` 呼叫父類別的 constructor，要寫在第一行。`flavor` 是 `private`，子類別不能自己設定。" },
  { id: "super-method", g: 10, ask: "先拿 Cup 版本的結果，再加字", code: "String label() {\n    return ▢ + \" hot\";\n}", a: ["super.label()"], ex: `System.out.println(new Cup("tea", 300).label());\nSystem.out.println(new HotCup("cocoa", 250, 60).label());`, out: "tea 300\ncocoa 250 hot", why: "寫成 `label()` 會一直呼叫自己。加 `super.` 才是父類別的版本。" },
  { id: "override", g: 10, ask: "請 Java 檢查我真的有覆寫到", code: "▢\nString label() { ... }", a: ["@Override"], decl: `class Box { String name() { return "box"; } }\nclass Gift extends Box {\n    @Override String nmae() { return "gift"; }   // 打錯字\n}`, ex: `System.out.println(new Gift().name());`, err: "compile", why: "打錯名字或參數時，會直接不能編譯，馬上就知道。" },
  { id: "over-vs", g: 10, ask: "子類別重寫、參數完全相同，叫做", code: "// ▢", a: ["overriding"], opts: ["overriding", "overloading"], ex: `Cup x = new HotCup("cocoa", 250, 60);\nSystem.out.println(x.label());`, out: "cocoa 250 hot", why: "overriding：子類別換掉父類別的版本。overloading：同名但**參數不同**，兩個都還在。" },
  { id: "dynamic", g: 10, ask: "x.label() 會跑哪個版本？", code: "Cup x = new HotCup(\"cocoa\", 250, 60);\nx.label();   // ▢ 的", a: ["HotCup"], opts: ["Cup", "HotCup"], ex: `ArrayList<Cup> cups = new ArrayList<Cup>();\ncups.add(new Cup("tea", 300));\ncups.add(new HotCup("cocoa", 250, 60));\nfor (Cup c : cups) {\n    System.out.println(c.label());\n}`, out: "tea 300\ncocoa 250 hot", why: "**執行**時看真正的物件。所以清單裝 `Cup`，每一杯還是會用自己的版本。" },
  { id: "static-type", g: 10, ask: "x 宣告成 Cup，可以呼叫 getTemp() 嗎？", code: "Cup x = new HotCup(\"cocoa\", 250, 60);\nx.getTemp();   // ▢", a: ["不行"], opts: ["可以", "不行"], ex: `Cup x = new HotCup("cocoa", 250, 60);\nx.getTemp();`, err: "compile", why: "**編譯**時看宣告的型別。`Cup` 沒有 `getTemp()`，所以不能編譯。" },
  { id: "equals-param", g: 10, ask: "覆寫 equals，參數型別要寫", code: "public boolean equals(▢ o)", a: ["Object"], ex: `Cup a = new Cup("tea", 300);\nCup b = new Cup("tea", 300);\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));`, out: "false\ntrue", why: "寫成 `equals(Cup o)` 只是 overloading，`ArrayList` 的 `contains`、`remove` 都不會用到它。" },
  { id: "instanceof", g: 10, ask: "這個物件是不是 HotCup？", code: "x ▢ HotCup", a: ["instanceof"], ex: `Cup t = new Cup("tea", 300);\nCup h = new HotCup("cocoa", 250, 60);\nSystem.out.println(t instanceof HotCup);\nSystem.out.println(h instanceof HotCup);\nSystem.out.println(h instanceof Cup);`, out: "false\ntrue\ntrue", why: "讀成「是不是這一種？」就好，答案是 `true` 或 `false`。熱飲也是杯子，所以最後一個是 `true`。" },
  { id: "downcast", g: 10, ask: "確定是 Cup 後，當成 Cup 來用", code: "Cup other = ▢ o;", a: ["(Cup)"], ex: `Object o = new Cup("tea", 300);\nif (o instanceof Cup) {\n    Cup other = (Cup) o;\n    System.out.println(other.getMl());\n}`, out: "300", why: "`o` 宣告成 `Object`，看不到 `getMl()`。轉型後才看得到。先檢查再轉，才不會出錯。" },
  { id: "to-string", g: 10, ask: "println(物件) 時會自動呼叫", code: "public String ▢ { return label(); }", a: ["toString()"], decl: `class Box {\n    public String toString() { return "a box"; }\n}`, ex: `Box b = new Box();\nSystem.out.println(b);`, out: "a box", why: "沒有覆寫的話，會印出 class 名稱加一串代碼。" },
  { id: "interface", g: 10, ask: "答應做到 interface 規定的方法", code: "class Box ▢ Comparable<Box>", a: ["implements"], decl: `class Box implements Comparable<Box> {\n    int size;\n    Box(int size) { this.size = size; }\n    public int compareTo(Box other) { return size - other.size; }\n}`, ex: `System.out.println(new Box(3).compareTo(new Box(5)));`, out: "-2", why: "interface 是「一定要會做什麼」的清單。`Comparable` 規定要有 `compareTo`。" },
  { id: "abstract", g: 10, ask: "只有名字、沒有內容，子類別要寫完", code: "▢ double area();", a: ["abstract"], decl: `abstract class Shape {\n    abstract double area();\n}\nclass Square extends Shape {\n    double side = 3;\n    double area() { return side * side; }\n}`, ex: `Shape s = new Square();\nSystem.out.println(s.area());`, out: "9.0", why: "有 `abstract` 方法的 class 也要是 `abstract`，不能直接 `new`。" },
];

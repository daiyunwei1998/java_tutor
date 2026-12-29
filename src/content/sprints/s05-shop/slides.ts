import type { VizConfig } from "../../types";

/** The short version: one slide per textbook chapter. `api` rows are [code, what it gives back, what it does]. */
export type Slide = {
  title: string;
  /** The one sentence to remember. */
  big: string;
  points: string[];
  api: [code: string, gives: string, does: string][];
  /** A small example, for chapters where code says more than a diagram. */
  code?: string;
  viz: VizConfig[];
  /** Which problem practises it. */
  practice: string[];
};

export const SLIDES: Slide[] = [
  {
    title: "Unit 1　變數、型別、運算", big: "先看型別，再看算式。",
    points: ["primitive 直接存值：`int`、`long`、`double`、`boolean`、`char`", "`int` 大約到正負 21 億，超過會**繞回負數**（overflow）；更大用 `long`", "`int / int` 直接丟掉小數；有一個 `double` 就有小數", "**先算完，最後才轉**：`(int) (a / b)`"],
    api: [["7 / 2", "3", "整數除法"], ["7 % 2", "1", "剩下的"], ["(double) 7 / 2", "3.5", "先轉再除"], ["(double) (7 / 2)", "3.0", "太晚轉，小數已經丟了"], ["(int) (x + 0.5)", "int", "四捨五入（x 不是負的）"], ["x += 2;　x++;", "", "x = x + 2;　x = x + 1;"]],
    code: "int b = a++;   // b 拿到舊的 a，然後 a 加 1\nint b = ++a;   // a 先加 1，b 拿到新的\n\nint x = Integer.MAX_VALUE;   // 2147483647\nx = x + 1;                   // -2147483648\n\nlong big = 3000000000L;      // long 的數字後面加 L",
    viz: [], practice: ["CP-1"],
  },
  {
    title: "Unit 2　物件、String、Math", big: "String 從不改自己，每次都給你一個新的。",
    points: ["`new` 做出物件；變數只是**指向**物件的箭頭", "位置從 0 開始，最後一個是 `length() - 1`", "比內容用 `equals`；`==` 問的是**同一個物件嗎**", "結果要接住：`s = s.toUpperCase();`"],
    api: [["s.length()", "int", "有幾個字"], ["s.substring(1, 3)", "String", "位置 1、2（不包含 3）"], ["s.substring(3)", "String", "位置 3 到最後"], ["s.indexOf(\"a\")", "int", "第一個在哪，沒有就 -1"], ["s.equals(t)", "boolean", "內容一樣嗎"], ["s.compareTo(t)", "int", "負：s 在前面"], ["(int) (Math.random() * n) + a", "int", "從 a 開始的 n 個數字選一個"], ["Math.abs(x)　Math.pow(a, b)", "", "絕對值；次方（給 double）"], ["Integer.parseInt(\"12\")", "int", "文字變數字"]],
    viz: [{ type: "trace", title: "箭頭指向誰？", traceId: "board-new" }], practice: ["CP-2"],
  },
  {
    title: "Unit 3　if 和 boolean", big: "一個一個往下看，第一個成立的就是答案。",
    points: ["`=` 是存進去，`==` 是問一不一樣", "else-if 的**順序**會影響答案", "`&&` 左邊是 `false`，右邊就不看了；所以先檢查 `null`、先檢查位置", "`else` 配**最近的** `if`，不看縮排；都寫大括號就不會錯"],
    api: [["a && b", "boolean", "兩個都要"], ["a || b", "boolean", "一個就夠"], ["!a", "boolean", "相反"], ["!(a && b)", "!a || !b", "De Morgan：and 變 or"], ["!(a || b)", "!a && !b", "De Morgan：or 變 and"], ["x >= 0 && x <= 10", "boolean", "0 到 10 之間"]],
    code: "if (temp < 30) {\n    return \"freezing\";\n} else if (temp < 50) {   // 到這裡已經知道 >= 30\n    return \"cold\";\n} else {\n    return \"nice\";\n}\n\n// 剛好在界線上的數字（30、50）一定要試",
    viz: [], practice: ["CP-3"],
  },
  {
    title: "Unit 4　迴圈", big: "知道次數用 for，只知道何時停用 while。",
    points: ["三件事：從哪開始、什麼時候繼續、每圈改什麼", "少了「每圈改什麼」就是無窮迴圈", "巢狀：外圈走**一步**，內圈跑**一輪**", "每一行做一次的事，放在外圈裡、內圈外"],
    api: [["for (int i = 0; i < n; i++)", "n 次", "0 到 n - 1"], ["for (int i = n; i >= 1; i--)", "n 次", "倒著數"], ["for (int i = 0; i < n; i += 2)", "", "隔一個"], ["while (n > 0) { n /= 10; }", "", "一位一位拿掉"], ["s.substring(i, i + 1)", "String", "字串的第 i 個字"]],
    viz: [{ type: "traversal", title: "巢狀迴圈", modes: ["row-major"], rows: 3, cols: 4 }], practice: ["CP-4"],
  },
  {
    title: "Unit 5　寫 method", big: "收什麼、做什麼、交回什麼。",
    points: ["`static`：用 class 的名字叫，不用先 `new`", "`void`：什麼都不交回；其他型別一定要 `return`", "`return` 交回去，而且方法**馬上結束**；`println` 只是印出來", "參數是**拷貝**：在裡面改 `n`，外面不變", "變數只活在宣告它的 `{ }` 裡（scope）"],
    api: [["public", "", "別的 class 也能用"], ["static", "", "屬於 class"], ["int", "", "回傳型別"], ["digitSum", "", "名字"], ["(int n)", "", "參數：收什麼"], ["名字一樣、參數不同", "", "overloading"]],
    code: "public static int digitSum(int n) {\n    int sum = 0;          // 區域變數\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    return sum;           // 交回去\n}\n\nint x = Loops.digitSum(154);   // 要有人接",
    viz: [], practice: ["CP-4"],
  },
  {
    title: "Unit 6　寫 class", big: "class 是模板，object 是照模板做出來的。",
    points: ["欄位 `private`，每個 object 自己一份", "constructor：名字和 class 一樣，**沒有回傳型別**", "同名時，`this.name` 是欄位，`name` 是參數", "`static` 欄位全部共用一份；static 方法裡沒有 `this`"],
    api: [["new BankAccount(\"Amy\", 7)", "object", "跑 constructor"], ["this(name, number, 0);", "", "叫另一個 constructor"], ["public double getBalance()", "double", "getter：只給看"], ["public void setName(String n)", "void", "setter：先檢查再改"], ["public String toString()", "String", "println 時自動用"], ["BankAccount.getMade()", "int", "static：用 class 的名字"]],
    viz: [{ type: "trace", title: "static：全部共用一份", traceId: "acct-static" }, { type: "trace", title: "constructor 做了什麼", traceId: "board-new" }], practice: ["CP-5"],
  },
  {
    title: "Unit 7　array", big: "大小固定，做好就不能變。",
    points: ["`new int[3]`：3 格，都是 0。`new String[3]`：3 格，都是 `null`", "位置 0 到 `length - 1`，超過就 ArrayIndexOutOfBoundsException", "`length` **沒有**括號", "for-each 不知道位置，也不能把新的值存回去"],
    api: [["int[] a = new int[3];", "", "3 格，都是 0"], ["int[] a = {5, 3, 8};", "", "直接給值"], ["a.length", "int", "有幾格"], ["a[i]", "", "看第 i 格"], ["a[i] = x;", "", "換掉第 i 格"], ["a[a.length - 1]", "", "最後一格"], ["for (int x : a)", "", "每個都看"], ["Arrays.toString(a)", "String", "印出來看"]],
    viz: [{ type: "array-algo", title: "走一遍：找最大", algorithms: ["max"] }], practice: ["CP-8", "CP-9"],
  },
  {
    title: "Unit 8　ArrayList", big: "會自己變長變短，但只能放物件。",
    points: ["不能放 primitive：`ArrayList<Integer>`，不是 `<int>`", "要先 `new`，不然是 `null`", "`remove(1)` 是**位置** 1，不是內容 1", "邊走邊刪：從**後面**走，才不會漏", "`import java.util.ArrayList;`"],
    api: [["list.size()", "int", "有幾個"], ["list.add(x)", "boolean", "放最後"], ["list.add(i, x)", "void", "插在位置 i，後面往後移"], ["list.get(i)", "東西", "看位置 i"], ["list.set(i, x)", "舊的", "換掉位置 i，數量不變"], ["list.remove(i)", "被刪的", "後面往前補"]],
    viz: [{ type: "array-list", title: "按一個方法，看清單怎麼變" }, { type: "array-algo", title: "邊走邊刪", algorithms: ["remove-forward", "remove-backward"] }], practice: ["CP-6"],
  },
  {
    title: "Unit 8　Search 和 Sort", big: "每一步都問：哪一段已經確定了？",
    points: ["linear：全部看完，才能說沒有（`return -1` 在迴圈外）", "binary：**要先排好**，每次丟掉一半", "selection：找剩下最小的，**交換**到前面。前 k 個就是最後的位置", "insertion：拿下一個，**插進**左邊。前 k 個排好了，但還可能移動"],
    api: [["lo = mid + 1", "", "中間太小，丟左半"], ["hi = mid - 1", "", "中間太大，丟右半"], ["while (lo <= hi)", "", "還有格子可以看"], ["temp = a[i]; a[i] = a[min]; a[min] = temp;", "", "交換要三行"], ["while (j >= 0 && a[j] > x)", "", "insertion：往左找位置"], ["s.compareTo(t) < 0", "", "String 的「小於」"]],
    viz: [{ type: "array-algo", title: "Search", algorithms: ["find", "binary"] }, { type: "array-algo", title: "Sort", algorithms: ["selection", "insertion"] }], practice: ["CP-8", "CP-9"],
  },
  {
    title: "Unit 9　2D array", big: "裝陣列的陣列：m[列][欄]。",
    points: ["`m[r]` 是一整列，型別是 `int[]`", "一列一列：外圈 `r`。一欄一欄：外圈 `c`，裡面還是 `m[r][c]`", "只看一欄：`c` 不動，`r` 動", "每一列的和：`sum = 0` 放在外圈**裡面**"],
    api: [["new int[2][3]", "", "2 列 3 欄"], ["m.length", "int", "幾列"], ["m[0].length", "int", "幾欄"], ["m[r][c]", "int", "一格"], ["for (int[] row : m)", "", "每一列"], ["for (int v : row)", "", "一列裡的每一格"], ["m[i][i]", "int", "對角線"]],
    viz: [{ type: "traversal", title: "三種走法", modes: ["row-major", "column-major", "enhanced-for"], rows: 2, cols: 3 }, { type: "matrix-algo", title: "列、欄、對角線", algorithms: ["row-sum", "column-sum", "main-diagonal"] }], practice: ["CP-7"],
  },
  {
    title: "Unit 10　繼承", big: "編譯看宣告的型別，執行看真正的物件。",
    points: ["`extends` 是「**是一種**」；「裡面有」用欄位", "`super(...)` 放 constructor 第一行", "**override**：參數一樣，換掉父類別的。**overload**：參數不同，多一個", "父類別的 `private` 不能直接碰，用 getter", "`equals` 的參數一定是 `Object`"],
    api: [["class B extends A", "", "B 是一種 A"], ["super(name, balance);", "", "叫父類別的 constructor"], ["super.toString()", "String", "叫父類別的版本"], ["@Override", "", "請 Java 檢查有沒有覆寫到"], ["x instanceof B", "boolean", "是不是這一種"], ["(B) x", "B", "當成 B 來用"], ["a.compareTo(b)", "int", "負、0、正"], ["implements Comparable<A>", "", "答應會寫 compareTo"]],
    viz: [{ type: "trace", title: "會跑誰的版本？", traceId: "best-of" }], practice: ["CP-10"],
  },
];

import { Tracer, type Trace } from "@/lib/trace";

const CLASS = `
class Board {
    String name;
    int[] scores;
    int count;
    Board(String name, int size) {
        this.name = name;
        scores = new int[size];
    }
    void add(int score) {
        scores[count] = score;
        count++;
    }
}
// main:
Board a = new Board("Amy", 2);
a.add(90);
Board[] all = new Board[2];
all[0] = a;
`;

/** Two kinds of `new`: an object, and an array. */
const boardNew = (() => {
  const t = new Tracer(CLASS);
  t.call("main");
  t.step(0, "`class` 只是模板。右邊還沒有任何物件。");
  const a = t.newObject("Board", { name: null, scores: null, count: 0 });
  t.step(15, "`new Board` 先做出物件。欄位是預設值：`null`、`null`、0。**還沒有陣列。**");
  t.call("Board(name, size)", { this: a, name: '"Amy"', size: 2 }).step(5, "跑 constructor。`this` 是剛做好的物件，`name` 和 `size` 是參數。");
  t.setField(a, "name", '"Amy"').step(6, "左邊 `this.name` 是欄位，右邊 `name` 是參數。", {
    ask: { q: "下一行 scores = new int[size]; 誰會變？", options: ["做出一個新的區域變數", "欄位 scores 指向新的陣列"], answer: 1, explain: "前面沒有寫型別，所以是改原本的欄位。" },
  });
  const arr = t.newArray("int", [0, 0]);
  t.setField(a, "scores", arr).step(7, "`new int[2]` 做出一個有 2 格的陣列，欄位 `scores` 指向它。格子一開始是 0。");
  t.ret().set("a", a).step(15, "constructor 結束，參數不見了。物件和陣列還在，因為 `a` 找得到它們。");
  t.call("a.add(score)", { this: a, score: 90 });
  t.setItem(arr, 0, 90).step(10, "`scores[count]`：`count` 是 0，所以放進第 0 格。");
  t.setField(a, "count", 1).ret().step(11, "`count` 變成 1，下一個分數會放第 1 格。", {
    ask: { q: "下一行 new Board[2] 會做出幾個 Board？", options: ["0 個", "2 個"], answer: 0, explain: "只做出 2 個格子，每格都是 null。" },
  });
  const all = t.newArray("Board", [null, null]);
  t.set("all", all).step(17, "`new Board[2]` 是做**格子**，不是做板子。現在呼叫 `all[0].add(90)` 會 `NullPointerException`。");
  t.setItem(all, 0, a).step(18, "把 `a` 放進第 0 格：多一個箭頭指向同一個板子，沒有新的板子。`all[1]` 還是 `null`。");
  return t.build();
})();

/** The same constructor with one extra `int[]`. */
const boardShadow = (() => {
  const t = new Tracer(CLASS.replace("        scores = new", "        int[] scores = new"));
  t.call("main");
  const a = t.newObject("Board", { name: null, scores: null, count: 0 });
  t.step(15, "物件做好了，欄位都是預設值。");
  t.call("Board(name, size)", { this: a, name: '"Amy"', size: 2 });
  t.setField(a, "name", '"Amy"').step(6, "名字存好了。", {
    ask: { q: "下一行多寫了 int[]。欄位 scores 會變嗎？", options: ["會", "不會"], answer: 1, explain: "寫了型別，就是宣告一個新的變數。" },
  });
  const arr = t.newArray("int", [0, 0]);
  t.set("scores", arr).step(7, "`int[] scores` 是一個**新的區域變數**，住在左邊的方法裡。右邊物件的欄位 `scores` 還是 `null`。");
  t.ret().set("a", a).collect().step(15, "constructor 結束，區域變數不見了。沒有人指向那個陣列，它也不見了。欄位還是 `null`。");
  t.call("a.add(score)", { this: a, score: 90 }).step(10, "`scores` 是 `null`，沒有格子可以放。", { error: "NullPointerException" });
  return t.build();
})();

/** A parent method that calls an overridden method. */
const bestOf = (() => {
  const t = new Tracer(`
class ScoreBoard {
    double average() { return 75.0; }   // 全部一起算
    int rounded() { return (int) (average() + 0.5); }
}
class BestOf extends ScoreBoard {
    double average() { return 90.0; }   // 去掉最低分
}
// main:（兩個都加了 90 和 60）
ScoreBoard a = new ScoreBoard();
ScoreBoard x = new BestOf();
System.out.println(a.rounded());
System.out.println(x.rounded());
`);
  t.call("main");
  const a = t.newObject("ScoreBoard", { count: 2 });
  t.set("a", a).step(9, "`a` 的物件是 `ScoreBoard`。");
  const x = t.newObject("BestOf", { count: 2, bonus: 0 });
  t.set("x", x).step(10, "`x` 宣告成 `ScoreBoard`，但**真正的物件**是 `BestOf`。");
  t.print("75").step(11, "`a` 是 `ScoreBoard`，`average()` 跑自己的，印出 75。");
  t.call("rounded()", { this: x }).step(3, "`BestOf` 沒寫 `rounded()`，所以跑父類別的。注意 `this` 指向誰。", {
    ask: { q: "這裡的 average() 會跑哪一個？", options: ["ScoreBoard 的，因為現在在 ScoreBoard 裡", "BestOf 的，因為 this 是 BestOf"], answer: 1, explain: "永遠看真正的物件，不看程式寫在哪裡。" },
  });
  t.call("BestOf.average()", { this: x }).step(6, "`this` 是 `BestOf`，所以跑 `BestOf` 的 `average()`，得到 90.0。");
  t.ret().step(3, "回到 `rounded()`，算出 90。");
  t.ret().print("90").step(12, "印出 90。所以只要覆寫 `average()`，`rounded()` 和 `toString()` 就自動跟著對了。");
  return t.build();
})();

export const shopTraces: Record<"board-new" | "board-shadow" | "best-of", Trace> = { "board-new": boardNew, "board-shadow": boardShadow, "best-of": bestOf };

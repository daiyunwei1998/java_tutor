import { Tracer, type Trace } from "@/lib/trace";

/** One class, two objects, then an alias: lesson 6. */
const cupObjects = (() => {
  const t = new Tracer(`
class Cup {
    String flavor;
    int ml;
    Cup(String flavor, int ml) {
        this.flavor = flavor;
        this.ml = ml;
    }
    void drink(int n) { ml -= n; }
}
// main:
Cup a = new Cup("tea", 300);
Cup b = new Cup("milk", 200);
a.drink(100);
Cup c = a;
c.drink(50);
`);
  t.call("main");
  t.step(0, "上面的 `class Cup` 只是**模板**。右邊還沒有任何杯子。");
  const a = t.newObject("Cup", { flavor: null, ml: 0 });
  t.step(11, "`new` 照著模板做出一個杯子。欄位先是 `null` 和 0。");
  t.call("Cup(flavor, ml)", { this: a, flavor: '"tea"', ml: 300 }).step(4, "接著跑 constructor。`this` 指向剛做好的杯子，`flavor` 和 `ml` 是傳進來的值。");
  t.setField(a, "flavor", '"tea"').step(5, "左邊 `this.flavor` 是杯子的欄位，右邊 `flavor` 是參數。");
  t.setField(a, "ml", 300).step(6, "同樣的，把 300 存進杯子。");
  t.ret().set("a", a).step(11, "constructor 結束，參數不見了，杯子還在。`a` 存的是**箭頭**，不是杯子本身。");
  const b = t.newObject("Cup", { flavor: '"milk"', ml: 200 });
  t.set("b", b).step(12, "再 `new` 一次，就是另一個杯子，有自己的 `flavor` 和 `ml`。", {
    ask: { q: "下一行是 a.drink(100)。b 的 ml 會變嗎？", options: ["會", "不會"], answer: 1, explain: "點的左邊是 a，只改 a 指向的杯子。" },
  });
  t.setField(a, "ml", 200).step(13, "點的左邊是誰，就改誰。`a` 剩 200，`b` 沒變。", {
    ask: { q: "下一行是 Cup c = a; 之後總共有幾個杯子？", options: ["2 個", "3 個"], answer: 0, explain: "沒有 new，就沒有新杯子。" },
  });
  t.set("c", a).step(14, "沒有 `new`，只是多一個箭頭。`a` 和 `c` 指向同一個杯子。", {
    ask: { q: "執行 c.drink(50) 後，a.ml 是多少？", options: ["200", "150"], answer: 1, explain: "a 和 c 是同一個杯子。" },
  });
  t.setField(a, "ml", 150).step(15, "從 `c` 改，從 `a` 也看得到，因為是同一個。");
  return t.build();
})();

/** Which label() runs, and what the compiler allows: lesson 10. */
const hotcupCalls = (() => {
  const t = new Tracer(`
class Cup {
    String label() { return flavor + " " + ml; }
}
class HotCup extends Cup {
    String label() { return super.label() + " hot"; }
}
// main:
Cup t = new Cup("tea", 300);
Cup x = new HotCup("cocoa", 250, 60);
System.out.println(t.label());
System.out.println(x.label());
`);
  t.call("main");
  t.step(0, "兩個變數都宣告成 `Cup`。注意右邊**真正的物件**是哪一種。");
  const c = t.newObject("Cup", { flavor: '"tea"', ml: 300 });
  t.set("t", c).step(8, "`t` 指向一個 `Cup`。");
  const h = t.newObject("HotCup", { flavor: '"cocoa"', ml: 250, temp: 60 });
  t.set("x", h).step(9, "`x` 宣告成 `Cup`，但真正的物件是 `HotCup`，裡面有從 `Cup` 來的 `flavor`、`ml`，加上自己的 `temp`。");
  t.print("tea 300").step(10, "`t` 的物件是 `Cup`，跑 `Cup` 的 `label()`。", {
    ask: { q: "x.label() 會跑哪一個版本？", options: ["Cup 的，因為 x 宣告成 Cup", "HotCup 的，因為物件是 HotCup"], answer: 1, explain: "執行時看真正的物件。" },
  });
  t.call("HotCup.label()", { this: h }).step(5, "物件是 `HotCup`，所以進到 `HotCup` 的 `label()`。它先呼叫 `super.label()`。");
  t.call("Cup.label()", { this: h }).step(2, "`super.label()` 跑父類別的版本，得到 `\"cocoa 250\"`。");
  t.ret().step(5, "回到 `HotCup`，後面接上 `\" hot\"`。");
  t.ret().print("cocoa 250 hot").step(11, "印出 `cocoa 250 hot`。**編譯**看宣告的型別，**執行**看真正的物件。");
  return t.build();
})();

export const shopTraces: Record<"cup-objects" | "hotcup-calls", Trace> = { "cup-objects": cupObjects, "hotcup-calls": hotcupCalls };

public class Cup {
    // TODO 5：兩個欄位最前面都加上 private
    private String flavor;
    private int ml;
    private static int made = 0;

    public Cup(String flavor, int ml) {
        // TODO 3：把參數 flavor 存進這個杯子：this.flavor = flavor;
        // TODO 4：用同樣的方法存 ml
        this.flavor = flavor;
        this.ml = ml;
        // TODO 9：加一行 made++;
        made++;
    }

    // TODO 6：ml 減掉 n
    public void drink(int n) {
        ml -= n;
    }

    // TODO 7：回傳 ml
    public int getMl() {
        return ml;
    }

    // TODO 8：回傳 flavor + " " + ml
    public String label() {
        return flavor + " " + ml;
    }

    // TODO 10：回傳 made
    public static int getMade() {
        return made;
    }
}

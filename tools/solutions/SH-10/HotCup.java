public class HotCup extends Cup {
    private int temp;

    public HotCup(String flavor, int ml, int temp) {
        // TODO 1：改成 super(flavor, ml);
        super(flavor, ml);
        // TODO 2：把參數 temp 存進這個物件的 temp
        this.temp = temp;
    }

    // TODO 3：回傳 temp
    public int getTemp() {
        return temp;
    }

    // TODO 4：覆寫 label()，回傳 super.label() + " hot"
    @Override
    public String label() {
        return super.label() + " hot";
    }
}

public class Tools {

    // TODO 1：收杯數，回傳 qty * 35
    static int price(int qty) {
        return qty * 35;
    }

    // TODO 2：收杯數和折扣，回傳 qty * 35 * rate
    static double price(int qty, double rate) {
        return qty * 35 * rate;
    }

    // TODO 3：收尺寸，內容是 "L" 回傳 45，否則回傳 35
    static int price(String size) {
        if (size.equals("L")) { return 45; }
        return 35;
    }

    public static void main(String[] args) {
        System.out.println(price(3));
        System.out.println(price(2, 0.9));
        System.out.println(price("L"));
    }
}

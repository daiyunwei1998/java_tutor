public class Shop {

    // 單價 price，買 qty 杯，打 9 折，四捨五入成整數。
    static int pay(int price, int qty) {
        // TODO 1：宣告 int total，存 price * qty
        int total = price * qty;
        // TODO 2：宣告 double after，存 total * 0.9
        double after = total * 0.9;
        // TODO 3：把下面的 0 換成 (int) (after + 0.5)
        return (int) (after + 0.5);
    }

    public static void main(String[] args) {
        System.out.println(pay(35, 3));
    }
}

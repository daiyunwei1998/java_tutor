public class Label {

    // name("Milk Tea-L") 回傳 "Milk Tea"
    static String name(String order) {
        // TODO 1：宣告 int dash，用 order.indexOf("-") 找位置
        int dash = order.indexOf("-");
        // TODO 2：回傳 order.substring(0, dash)
        return order.substring(0, dash);
    }

    // size("Milk Tea-L") 回傳 "L"
    static String size(String order) {
        // TODO 3：宣告 int dash，找 "-" 的位置
        int dash = order.indexOf("-");
        // TODO 4：回傳 "-" 後面的字，從 dash + 1 開始
        return order.substring(dash + 1);
    }

    // 取餐號：1 到 50 的亂數
    static int ticket() {
        // TODO 5：回傳 (int) (Math.random() * 50) + 1
        return (int) (Math.random() * 50) + 1;
    }

    public static void main(String[] args) {
        String order = "Milk Tea-L";
        System.out.println(name(order));
        System.out.println(size(order));
        System.out.println(ticket());
    }
}

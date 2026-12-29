public class Price {

    static int pay(int base, String size, boolean member) {
        int pay = base;
        // TODO 1：如果 size 的內容是 "L"，pay 加 10
        if (size.equals("L")) { pay += 10; }
        // TODO 2：否則如果 size 的內容是 "M"，pay 加 5
        else if (size.equals("M")) { pay += 5; }
        // TODO 3：如果 pay 大於等於 100，而且 member 是 true，pay 減 10
        if (pay >= 100 && member) { pay -= 10; }
        return pay;
    }

    public static void main(String[] args) {
        System.out.println(pay(95, "L", true));
        System.out.println(pay(95, "M", false));
    }
}

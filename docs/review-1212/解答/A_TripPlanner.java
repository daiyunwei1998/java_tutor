/*
 * A 旅行預算器（Unit 1–5）
 * 每個 method 都有：目標、例子。把 // TODO 換成你的程式。
 * 寫完按 Run，看最下面 ✅ / ❌。
 */
public class A_TripPlanner {

    // 1. 開車要花多少油錢？
    //    例：tripCost(300, 36, 2.5) → 20.83...
    public static double tripCost(int miles, double mpg, double gasPrice) {
        return miles / mpg * gasPrice;
    }

    // 2. 幾秒鐘 = 幾「整」天？
    //    例：wholeDays(320893) → 3
    public static int wholeDays(int seconds) {
        return seconds / (60 * 60 * 24);
    }

    // 3. 每週存 perWeek 元，存到 goal 要幾個月？（1 個月 = 4 週）
    //    例：monthsToSave(200, 20) → 2
    public static int monthsToSave(int goal, int perWeek) {
        int weeks = goal / perWeek;
        return weeks / 4;
    }

    // 4. 有 money 元，雞翅一隻 price 元，可以買幾隻？（不能買半隻）
    //    例：wings(4.50, 0.75) → 6
    public static int wings(double money, double price) {
        return (int) (money / price);
    }

    // 5. 先打 3 折（70% off），再用 coupon 打 8 折（20% off）。
    //    例：salePrice(100) → 24.0
    public static double salePrice(double price) {
        return price * 0.3 * 0.8;
    }

    // 6. 三個整數的平均（要有小數）。
    //    例：average(90, 85, 84) → 86.33...
    public static double average(int a, int b, int c) {
        return (a + b + c) / 3.0;
    }

    // 7. 組一句話。
    //    例：profile("Justin", 16, "red") → "Justin is 16. Color: red"
    public static String profile(String name, int age, String color) {
        return name + " is " + age + ". Color: " + color;
    }

    // 8. 三個名字的第一個字母。
    //    例：initials("Maffin", "Jay", "Lee") → "MJL"
    public static String initials(String first, String middle, String last) {
        return first.substring(0, 1) + middle.substring(0, 1) + last.substring(0, 1);
    }

    // 9. 第一個字大寫，其他小寫。
    //    例：fixName("ALEX") → "Alex"
    public static String fixName(String s) {
        return s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase();
    }

    // 10. 把所有 from 換成 to。只能用 indexOf 和 substring（不能用 replace）。
    //    例：replaceAll("cat and cat", "cat", "dog") → "dog and dog"
    //    例：replaceAll("very very good", "very ", "") → "good"
    public static String replaceAll(String msg, String from, String to) {
        int i = msg.indexOf(from);
        while (i >= 0) {
            msg = msg.substring(0, i) + to + msg.substring(i + from.length());
            i = msg.indexOf(from);
        }
        return msg;
    }

    // 11. msg 裡有幾個 x？用 indexOf 和 substring。
    //    例：countX("xaxbxx") → 4
    public static int countX(String msg) {
        int count = 0;
        int i = msg.indexOf("x");
        while (i >= 0) {
            count++;
            msg = msg.substring(i + 1);
            i = msg.indexOf("x");
        }
        return count;
    }

    // 12. 擲骰子：回傳 1 到 6 的亂數。
    public static int rollDice() {
        return (int) (Math.random() * 6) + 1;
    }

    // 13. 天氣：低於 30 "freezing"，低於 50 "cold"，低於 90 "nice"，其他 "hot"。
    //    例：weather(45) → "cold"
    public static String weather(int temp) {
        if (temp < 30) return "freezing";
        else if (temp < 50) return "cold";
        else if (temp < 90) return "nice";
        else return "hot";
    }

    // 14. 成績：92 以上 A，82–91 B，72–81 C，62–71 D，其他 F。
    //    例：grade(85) → 'B'
    public static char grade(int score) {
        if (score >= 92) return 'A';
        else if (score >= 82) return 'B';
        else if (score >= 72) return 'C';
        else if (score >= 62) return 'D';
        else return 'F';
    }

    // 15. 可以出門嗎？功課寫完「而且」房間整理好，「而且」（有人載「或」可以走路）。
    //    例：canGoOut(true, true, false, true) → true
    public static boolean canGoOut(boolean homework, boolean room, boolean ride, boolean walk) {
        return homework && room && (ride || walk);
    }

    // 16. 印出：100 90 80 ... 0（同一行）
    public static void countdown() {
        for (int i = 100; i >= 0; i -= 10) {
            System.out.print(i + " ");
        }
        System.out.println();
    }

    // 17. 從 10 到 1，每行印「10 is even」「9 is odd」…
    public static void evenOdd() {
        for (int x = 10; x >= 1; x--) {
            if (x % 2 == 0) System.out.println(x + " is even");
            else System.out.println(x + " is odd");
        }
    }

    // 18. 每次少最後一個字：hello / hell / hel / he / h
    public static void shrink(String msg) {
        while (msg.length() > 0) {
            System.out.println(msg);
            msg = msg.substring(0, msg.length() - 1);
        }
    }

    // 19. 印 rows 列、每列 cols 個 *
    //    例：stars(2, 3) →  ***
    //                       ***
    public static void stars(int rows, int cols) {
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }

    // 20. 印：55555 / 4444 / 333 / 22 / 1（每個一行）
    public static void numberTriangle() {
        for (int n = 5; n >= 1; n--) {
            for (int k = 0; k < n; k++) {
                System.out.print(n);
            }
            System.out.println();
        }
    }

    // ===== 測試（不用改） =====
    public static void main(String[] args) {
        check("1 tripCost", Math.round(tripCost(300, 36, 2.5) * 100) / 100.0, 20.83);
        check("2 wholeDays", wholeDays(320893), 3);
        check("3 monthsToSave", monthsToSave(200, 20), 2);
        check("4 wings", wings(4.50, 0.75), 6);
        check("5 salePrice", Math.round(salePrice(100) * 100) / 100.0, 24.0);
        check("6 average", Math.round(average(90, 85, 84) * 100) / 100.0, 86.33);
        check("7 profile", profile("Justin", 16, "red"), "Justin is 16. Color: red");
        check("8 initials", initials("Maffin", "Jay", "Lee"), "MJL");
        check("9 fixName", fixName("ALEX"), "Alex");
        check("10 replaceAll", replaceAll("cat and cat", "cat", "dog"), "dog and dog");
        check("10 replaceAll", replaceAll("very very good", "very ", ""), "good");
        check("11 countX", countX("xaxbxx"), 4);
        boolean ok = true, saw1 = false, saw6 = false;
        for (int i = 0; i < 1000; i++) {
            int d = rollDice();
            if (d < 1 || d > 6) ok = false;
            if (d == 1) saw1 = true;
            if (d == 6) saw6 = true;
        }
        check("12 rollDice", ok && saw1 && saw6, true);
        check("13 weather", weather(10) + weather(45) + weather(70) + weather(95), "freezingcoldnicehot");
        check("14 grade", "" + grade(95) + grade(85) + grade(72) + grade(62) + grade(30), "ABCDF");
        check("15 canGoOut", canGoOut(true, true, false, true), true);
        check("15 canGoOut", canGoOut(true, false, true, true), false);

        System.out.println("\n16 應該是：100 90 80 70 60 50 40 30 20 10 0");
        countdown();
        System.out.println("\n17 應該是：10 is even ... 1 is odd（10 行）");
        evenOdd();
        System.out.println("\n18 應該是：hello / hell / hel / he / h");
        shrink("hello");
        System.out.println("\n19 應該是：2 列 ***");
        stars(2, 3);
        System.out.println("\n20 應該是：55555 / 4444 / 333 / 22 / 1");
        numberTriangle();
    }

    static void check(String name, Object actual, Object expected) {
        if (actual.equals(expected)) System.out.println("✅ " + name);
        else System.out.println("❌ " + name + "：你的是 " + actual + "，應該是 " + expected);
    }
}

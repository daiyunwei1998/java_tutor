public class TextLab {

    public static int trips(int miles, int mpg, double gas, double money) {
        double cost = (double) miles / mpg * gas;
        return (int) (money / cost);
    }

    public static String fixName(String s) {
        return s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase();
    }

    public static String plan(int temp, boolean homework, boolean ride, boolean walk) {
        if (!homework || (!ride && !walk)) {
            return "stay home";
        }
        if (temp < 30) {
            return "freezing";
        } else if (temp < 50) {
            return "cold";
        } else if (temp < 90) {
            return "nice";
        } else {
            return "hot";
        }
    }

    public static String countdown(int from, int step) {
        String r = "";
        for (int i = from; i >= 0; i -= step) {
            if (i % 2 == 0) {
                r += i + " even\n";
            } else {
                r += i + " odd\n";
            }
        }
        return r;
    }

    public static String triangle(int n) {
        String r = "";
        for (int row = n; row >= 1; row--) {
            for (int i = 1; i <= row; i++) {
                r += row;
            }
            r += "\n";
        }
        return r;
    }

    public static String shrink(String word) {
        String r = "";
        while (word.length() > 0) {
            r += word + "\n";
            word = word.substring(0, word.length() - 1);
        }
        return r;
    }

    public static String replaceAll(String msg, String from, String to) {
        int at = msg.indexOf(from);
        while (at != -1) {
            msg = msg.substring(0, at) + to + msg.substring(at + from.length());
            at = msg.indexOf(from);
        }
        return msg;
    }

    public static void main(String[] args) {
        System.out.println(trips(300, 36, 2.5, 100));
        System.out.println(fixName("aLEX"));
        System.out.println(plan(45, true, false, true));
        System.out.print(countdown(10, 3));
        System.out.print(triangle(4));
        System.out.print(shrink("tea"));
        System.out.println(replaceAll("very very good", "very ", ""));
    }
}

public class Types {

    /** 有 money 元，一個 price 元，最多買幾個「完整的」？ */
    public static int howMany(double money, double price) {
        return (int) (money / price);
    }

    /** 三個整數的平均，要有小數。 */
    public static double average(int a, int b, int c) {
        return (a + b + c) / 3.0;
    }

    /** 秒數換成「幾小時幾分」，剩下的秒不管。7500 → "2 h 5 m" */
    public static String time(int seconds) {
        int h = seconds / 3600;
        int m = seconds % 3600 / 60;
        return h + " h " + m + " m";
    }

    /** 四捨五入成整數。x 不會是負的。不要用 Math.round。 */
    public static int round(double x) {
        return (int) (x + 0.5);
    }

    /** years 年有幾秒（一年 365 天）？100 年會超過 21 億。 */
    public static long secondsIn(int years) {
        return (long) years * 365 * 24 * 60 * 60;
    }

    /** low 到 high 的亂數整數，兩邊都有可能。randomFrom(1, 6) 是骰子。 */
    public static int randomFrom(int low, int high) {
        return (int) (Math.random() * (high - low + 1)) + low;
    }
}

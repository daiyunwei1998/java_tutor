public class Loops {

    // A. sum(5) 是 1 + 2 + 3 + 4 + 5
    static int sum(int n) {
        int sum = 0;
        // TODO 1：寫 for，i 從 1 到 n（n 也要）
        // TODO 2：迴圈裡把 i 加進 sum
        for (int i = 1; i <= n; i++) {
            sum += i;
        }
        return sum;
    }

    // B. 有 left 杯，每天賣 perDay 杯，幾天賣完？
    static int days(int left, int perDay) {
        int days = 0;
        // TODO 3：寫 while，left 大於 0 就繼續
        // TODO 4：迴圈裡 left 減 perDay，days 加 1
        while (left > 0) {
            left -= perDay;
            days++;
        }
        return days;
    }

    // C. w 裡面有幾個 "a"
    static int countA(String w) {
        int count = 0;
        // TODO 5：寫 for，i 從 0 開始，條件是 i < w.length()
        // TODO 6：如果 w.substring(i, i + 1) 的內容是 "a"，count 加 1
        for (int i = 0; i < w.length(); i++) {
            if (w.substring(i, i + 1).equals("a")) { count++; }
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(sum(5));
        System.out.println(days(100, 30));
        System.out.println(countA("banana"));
    }
}

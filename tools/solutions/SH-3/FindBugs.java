/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. 內容都是 "L"，應該是 true，卻得到 false
    static boolean isLarge(String size) {
        return size.equals("L");
    }

    // 2. sign(false) 應該是 "closed"，卻得到 "open"
    static String sign(boolean open) {
        if (open) {
            return "open";
        }
        return "closed";
    }

    // 3. extra(false) 應該是 0，卻得到 10
    static int extra(boolean big) {
        int pay = 0;
        if (big) { pay += 10; }
        return pay;
    }

    // 4. grade(95) 應該是 "A"，卻得到 "B"
    static String grade(int score) {
        String g = "C";
        if (score >= 90) { g = "A"; }
        else if (score >= 80) { g = "B"; }
        return g;
    }
}

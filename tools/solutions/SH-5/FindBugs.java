/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. hasA("tea") 應該是 true，卻得到 false
    static boolean hasA(String w) {
        for (int i = 0; i < w.length(); i++) {
            if (w.substring(i, i + 1).equals("a")) {
                return true;
            }
        }
        return false;
    }

    static void addTen(int n) {
        n += 10;
    }

    // 2. withCup(5) 應該是 15，卻得到 5。只改 withCup。
    static int withCup(int pay) {
        pay += 10;
        return pay;
    }
}

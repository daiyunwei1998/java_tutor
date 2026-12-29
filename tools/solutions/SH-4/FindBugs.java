/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. spaced("tea") 應該是 "t e a "，卻越界
    static String spaced(String w) {
        String r = "";
        for (int i = 0; i < w.length(); i++) {
            r = r + w.substring(i, i + 1) + " ";
        }
        return r;
    }

    // 2. reverse("tea") 應該是 "aet"，卻得到 "tea"
    static String reverse(String w) {
        String r = "";
        for (int i = 0; i < w.length(); i++) {
            r = w.substring(i, i + 1) + r;
        }
        return r;
    }

    // 3. stars(3) 應該有 3 行（1、2、3 顆），卻每行都 3 顆
    static String stars(int n) {
        String r = "";
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                r = r + "*";
            }
            r = r + "\n";
        }
        return r;
    }
}

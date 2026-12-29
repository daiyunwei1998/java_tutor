public class Words {

    /** 第一個字母大寫，其他小寫。"aLEX" → "Alex" */
    public static String fixName(String s) {
        return s.substring(0, 1).toUpperCase() + s.substring(1).toLowerCase();
    }

    /** 每一個 from 都換成 to。不要用 replace。to 裡面不會有 from。 */
    public static String replaceAll(String msg, String from, String to) {
        int at = msg.indexOf(from);
        while (at != -1) {
            msg = msg.substring(0, at) + to + msg.substring(at + from.length());
            at = msg.indexOf(from);
        }
        return msg;
    }

    /** letter（一個字母）在 s 裡出現幾次？ */
    public static int count(String s, String letter) {
        int n = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.substring(i, i + 1).equals(letter)) {
                n++;
            }
        }
        return n;
    }

    /** 照字母順序，哪一個在前面？一樣就回傳 a。 */
    public static String earlier(String a, String b) {
        if (a.compareTo(b) <= 0) {
            return a;
        }
        return b;
    }
}

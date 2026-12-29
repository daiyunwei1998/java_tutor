public class Loops {

    /** 從 from 每次少 step，數到 0 為止，每行一個。countdown(6, 3) → "6 even\n3 odd\n0 even\n" */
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

    /** triangle(3) → "333\n22\n1\n" */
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

    /** 每次少最後一個字母，直到沒有字母。shrink("tea") → "tea\nte\nt\n" */
    public static String shrink(String word) {
        String r = "";
        while (word.length() > 0) {
            r += word + "\n";
            word = word.substring(0, word.length() - 1);
        }
        return r;
    }

    /** 每一位數字加起來。digitSum(154) → 10 */
    public static int digitSum(int n) {
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        return sum;
    }
}

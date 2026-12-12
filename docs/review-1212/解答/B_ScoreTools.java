import java.util.ArrayList;

/*
 * B 成績工具箱（Unit 7–8）
 * 上半部用 int[]，下半部用 ArrayList。把 // TODO 換成你的程式。
 * 測試資料：{90, -3, 75, 100, 62, -8, 88}
 */
public class B_ScoreTools {

    // ========== Part 1：int[] ==========

    // 1. 隔一個印一個（index 0, 2, 4...）。例：90 75 62 88
    public static void printEveryOther(int[] arr) {
        for (int i = 0; i < arr.length; i += 2) System.out.print(arr[i] + " ");
        System.out.println();
    }

    // 2. 從最後一個印到第一個。例：88 -8 62 100 75 -3 90
    public static void printBackwards(int[] arr) {
        for (int i = arr.length - 1; i >= 0; i--) System.out.print(arr[i] + " ");
        System.out.println();
    }

    // 3. 用 for-each 印出所有「奇數值」。例：-3 75
    public static void printOddValues(int[] arr) {
        for (int v : arr) {
            if (v % 2 != 0) System.out.print(v + " ");
        }
        System.out.println();
    }

    // 4. 印出「奇數 index」的值（index 1, 3, 5...）。例：-3 100 -8
    public static void printOddIndices(int[] arr) {
        for (int i = 1; i < arr.length; i += 2) System.out.print(arr[i] + " ");
        System.out.println();
    }

    // 5. 全部加起來。例：404
    public static int getSum(int[] arr) {
        int sum = 0;
        for (int v : arr) sum += v;
        return sum;
    }

    // 6. 只加 >= 0 的。例：415
    public static int getSumNonNeg(int[] arr) {
        int sum = 0;
        for (int v : arr) if (v >= 0) sum += v;
        return sum;
    }

    // 7. 平均（要有小數）。例：57.71...
    public static double getAverage(int[] arr) {
        return (double) getSum(arr) / arr.length;
    }

    // 8. 最小值。例：-8
    public static int findMin(int[] arr) {
        int min = arr[0];
        for (int v : arr) if (v < min) min = v;
        return min;
    }

    // 9. 所有字串的字數加起來。例：{"cat", "banana", "hi"} → 11
    public static int getSumChars(String[] words) {
        int total = 0;
        for (String w : words) total += w.length();
        return total;
    }

    // ========== Part 2：ArrayList ==========

    // 10. 用 for-each 把 int[] 放進 ArrayList。
    public static ArrayList<Integer> toList(int[] arr) {
        ArrayList<Integer> list = new ArrayList<Integer>();
        for (int v : arr) list.add(v);
        return list;
    }

    // 11. 回傳一個「新的」反過來的 list。例：[1, 2, 3] → [3, 2, 1]
    public static ArrayList<Integer> reverse(ArrayList<Integer> list) {
        ArrayList<Integer> out = new ArrayList<Integer>();
        for (int i = list.size() - 1; i >= 0; i--) out.add(list.get(i));
        return out;
    }

    // 12. 回傳「偶數 index」的值組成的 list。例：[90, 75, 62, 88]
    public static ArrayList<Integer> evenIndex(ArrayList<Integer> list) {
        ArrayList<Integer> out = new ArrayList<Integer>();
        for (int i = 0; i < list.size(); i += 2) out.add(list.get(i));
        return out;
    }

    // 13. 回傳「偶數值」組成的 list。例：[90, 100, 62, -8, 88]
    public static ArrayList<Integer> evenValues(ArrayList<Integer> list) {
        ArrayList<Integer> out = new ArrayList<Integer>();
        for (int v : list) if (v % 2 == 0) out.add(v);
        return out;
    }

    // 14. 負數加起來。例：-11
    public static int sumNeg(ArrayList<Integer> list) {
        int sum = 0;
        for (int v : list) if (v < 0) sum += v;
        return sum;
    }

    // 15. ⚠️ 刪掉所有「長度 > 4」的字串（直接改 list）。
    //    例：[apple, banana, kiwi, grape, melon, fig] → [kiwi, fig]
    public static void removeLong(ArrayList<String> list) {
        for (int i = list.size() - 1; i >= 0; i--) {
            if (list.get(i).length() > 4) list.remove(i);
        }
    }

    // 16. 全部往左移一格，第一個放到最後。例：[1, 2, 3, 4] → [2, 3, 4, 1]
    public static void shiftLeftOne(ArrayList<Integer> list) {
        list.add(list.remove(0));
    }

    // 17. 把最小的移到最前面。例：[5, 3, 8, 1, 9] → [1, 5, 3, 8, 9]
    public static void moveSmallest(ArrayList<Integer> list) {
        int minIndex = 0;
        for (int i = 1; i < list.size(); i++) {
            if (list.get(i) < list.get(minIndex)) minIndex = i;
        }
        list.add(0, list.remove(minIndex));
    }

    // 18. 最長的字串。例：[kiwi, banana, fig] → "banana"
    public static String findLongest(ArrayList<String> list) {
        String longest = list.get(0);
        for (String s : list) if (s.length() > longest.length()) longest = s;
        return longest;
    }

    // 19. 把數字拆成一個一個的位數（提示：/ 10 和 % 10）。例：1234 → [1, 2, 3, 4]
    public static ArrayList<Integer> digits(int n) {
        ArrayList<Integer> out = new ArrayList<Integer>();
        while (n > 0) {
            out.add(0, n % 10);
            n = n / 10;
        }
        return out;
    }

    // ===== 測試（不用改） =====
    public static void main(String[] args) {
        int[] s = {90, -3, 75, 100, 62, -8, 88};

        System.out.println("1 應該是：90 75 62 88");
        printEveryOther(s);
        System.out.println("2 應該是：88 -8 62 100 75 -3 90");
        printBackwards(s);
        System.out.println("3 應該是：-3 75");
        printOddValues(s);
        System.out.println("4 應該是：-3 100 -8");
        printOddIndices(s);
        System.out.println();

        check("5 getSum", getSum(s), 404);
        check("6 getSumNonNeg", getSumNonNeg(s), 415);
        check("7 getAverage", Math.round(getAverage(s) * 100) / 100.0, 57.71);
        check("8 findMin", findMin(s), -8);
        check("8 findMin（全部是負數）", findMin(new int[]{-5, -2, -9}), -9);
        check("9 getSumChars", getSumChars(new String[]{"cat", "banana", "hi"}), 11);

        check("10 toList", toList(s).toString(), "[90, -3, 75, 100, 62, -8, 88]");
        ArrayList<Integer> list = L(90, -3, 75, 100, 62, -8, 88);
        check("11 reverse", reverse(L(1, 2, 3)).toString(), "[3, 2, 1]");
        check("12 evenIndex", evenIndex(list).toString(), "[90, 75, 62, 88]");
        check("13 evenValues", evenValues(list).toString(), "[90, 100, 62, -8, 88]");
        check("14 sumNeg", sumNeg(list), -11);

        ArrayList<String> words = new ArrayList<String>();
        words.add("apple"); words.add("banana"); words.add("kiwi");
        words.add("grape"); words.add("melon"); words.add("fig");
        removeLong(words);
        check("15 removeLong", words.toString(), "[kiwi, fig]");

        ArrayList<Integer> a = L(1, 2, 3, 4);
        shiftLeftOne(a);
        check("16 shiftLeftOne", a.toString(), "[2, 3, 4, 1]");
        ArrayList<Integer> b = L(5, 3, 8, 1, 9);
        moveSmallest(b);
        check("17 moveSmallest", b.toString(), "[1, 5, 3, 8, 9]");

        ArrayList<String> w2 = new ArrayList<String>();
        w2.add("kiwi"); w2.add("banana"); w2.add("fig");
        check("18 findLongest", findLongest(w2), "banana");
        check("19 digits", digits(1234).toString(), "[1, 2, 3, 4]");
    }

    static ArrayList<Integer> L(int... v) {
        ArrayList<Integer> out = new ArrayList<Integer>();
        for (int x : v) out.add(x);
        return out;
    }

    static void check(String name, Object actual, Object expected) {
        if (actual.equals(expected)) System.out.println("✅ " + name);
        else System.out.println("❌ " + name + "：你的是 " + actual + "，應該是 " + expected);
    }
}

import java.util.ArrayList;

/*
 * R0 找錯：每個 method 都有 1 個錯（不是編譯錯誤，是結果錯）。
 * 按 ✓ Test 看哪個錯，修好它。
 */
public class FixMe {

    // 1. 平均要有小數。例：average(7, 2) → 3.5
    public static double average(int total, int count) {
        return (double) total / count;
    }

    // 2. x 在 0 到 10 之間（包含 0 和 10）。
    public static boolean inRange(int x) {
        return x >= 0 && x <= 10;
    }

    // 3. 回傳 "1 2 3 ... n "。例：countUp(5) → "1 2 3 4 5 "
    public static String countUp(int n) {
        String s = "";
        for (int i = 1; i <= n; i++) {
            s = s + i + " ";
        }
        return s;
    }

    // 4. 回傳 "n ... 3 2 1 "。例：countDown(3) → "3 2 1 "
    public static String countDown(int n) {
        String s = "";
        while (n > 0) {
            s = s + n + " ";
            n--;
        }
        return s;
    }

    // 5. 倒著接起來。例：backwards({1, 3, 5, 7}) → "7 5 3 1 "
    public static String backwards(int[] arr) {
        String s = "";
        for (int i = arr.length - 1; i >= 0; i--) {
            s = s + arr[i] + " ";
        }
        return s;
    }

    // 6. 兩個字串內容一樣嗎？
    public static boolean sameWord(String a, String b) {
        return a.equals(b);
    }

    // 7. list 全部加起來。
    public static int sumList(ArrayList<Integer> list) {
        int sum = 0;
        for (int i = 0; i < list.size(); i++) {
            sum += list.get(i);
        }
        return sum;
    }

    // 8. 第一個字母。例：firstLetter("Maffin") → "M"
    public static String firstLetter(String s) {
        return s.substring(0, 1);
    }

    /** ▶ Run */
    public static void main(String[] args) {
        System.out.println("average(7, 2) = " + average(7, 2));
        System.out.println("inRange(10) = " + inRange(10));
        System.out.println("countUp(5) = " + countUp(5));
        System.out.println("countDown(3) = " + countDown(3));
        System.out.println("backwards = " + backwards(new int[]{1, 3, 5, 7}));
        System.out.println("sameWord = " + sameWord("hi", new String("hi")));
        ArrayList<Integer> list = new ArrayList<Integer>();
        list.add(4);
        list.add(9);
        System.out.println("sumList = " + sumList(list));
        System.out.println("firstLetter = " + firstLetter("Maffin"));
    }
}

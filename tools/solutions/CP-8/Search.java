import java.util.ArrayList;

public class Search {

    /** 一個一個找。回傳第一個 target 的位置，沒有就 -1。 */
    public static int find(int[] a, int target) {
        for (int i = 0; i < a.length; i++) {
            if (a[i] == target) {
                return i;
            }
        }
        return -1;
    }

    /** 同樣的事，換成 ArrayList 和 String。 */
    public static int find(ArrayList<String> list, String target) {
        for (int i = 0; i < list.size(); i++) {
            if (list.get(i).equals(target)) {
                return i;
            }
        }
        return -1;
    }

    /** 最小的在哪個「位置」？a 至少有一個數字。 */
    public static int minIndex(int[] a) {
        int min = 0;
        for (int i = 1; i < a.length; i++) {
            if (a[i] < a[min]) {
                min = i;
            }
        }
        return min;
    }

    /** a 已經由小到大。每次丟掉一半。沒有就 -1。 */
    public static int binary(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
}

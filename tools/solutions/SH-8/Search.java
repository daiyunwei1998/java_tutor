import java.util.Arrays;

public class Search {

    static int max(int[] a) {
        // TODO 1：宣告 int max，先存 a[0]
        // TODO 2：用 for-each 走一遍，x 比 max 大就更新 max
        // TODO 3：回傳 max
        int max = a[0];
        for (int x : a) {
            if (x > max) { max = x; }
        }
        return max;
    }

    static int find(int[] a, int target) {
        // TODO 4：從頭找，a[i] 等於 target 就回傳 i
        // TODO 5：全部看完都沒有，才回傳 -1
        for (int i = 0; i < a.length; i++) {
            if (a[i] == target) { return i; }
        }
        return -1;
    }

    static void selectionSort(int[] a) {
        for (int i = 0; i < a.length - 1; i++) {
            int min = i;
            for (int j = i + 1; j < a.length; j++) {
                // TODO 6：a[j] 比 a[min] 小，就把 min 改成 j
                if (a[j] < a[min]) { min = j; }
            }
            // TODO 7：用 int temp 交換 a[i] 和 a[min]
            int temp = a[i];
            a[i] = a[min];
            a[min] = temp;
        }
    }

    public static void main(String[] args) {
        int[] q = {6, 3, 8, 1};
        System.out.println(max(q));
        System.out.println(find(q, 8));
        selectionSort(q);
        System.out.println(Arrays.toString(q));
    }
}

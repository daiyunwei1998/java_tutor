/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. warmest({-5, -2, -9}) 應該是 -2，卻得到 0
    static int warmest(int[] a) {
        int max = a[0];
        for (int x : a) {
            if (x > max) { max = x; }
        }
        return max;
    }

    // 2. 交換後應該是 {1, 6}，卻變成 {1, 1}
    static void swapFirstTwo(int[] a) {
        int temp = a[0];
        a[0] = a[1];
        a[1] = temp;
    }

    // 3. binary search：在 {1, 3, 6, 8} 找 8 應該是 3，卻得到 -1
    static int binarySearch(int[] a, int target) {
        int lo = 0;
        int hi = a.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] == target) { return mid; }
            if (a[mid] < target) { lo = mid + 1; }
            else { hi = mid - 1; }
        }
        return -1;
    }
}

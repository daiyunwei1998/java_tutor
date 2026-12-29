import java.util.ArrayList;

/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. 應該全部變成 0，卻沒有變
    static void reset(int[] sales) {
        for (int i = 0; i < sales.length; i++) {
            sales[i] = 0;
        }
    }

    // 2. [5, 3, 1] 刪掉「數字 1」應該剩 [5, 3]，卻剩 [5, 1]
    static void removeOne(ArrayList<Integer> nums) {
        nums.remove(Integer.valueOf(1));
    }

    // 3. 應該拿到最後一個，卻越界
    static String last(ArrayList<String> names) {
        return names.get(names.size() - 1);
    }
}

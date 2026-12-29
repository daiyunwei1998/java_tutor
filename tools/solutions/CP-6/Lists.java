import java.util.ArrayList;

public class Lists {

    /** 陣列變清單。{5, 3} → [5, 3] */
    public static ArrayList<Integer> toList(int[] a) {
        ArrayList<Integer> r = new ArrayList<Integer>();
        for (int x : a) {
            r.add(x);
        }
        return r;
    }

    /** 回傳「新的」清單，順序相反。原本的不能變。 */
    public static ArrayList<Integer> reversed(ArrayList<Integer> list) {
        ArrayList<Integer> r = new ArrayList<Integer>();
        for (int x : list) {
            r.add(0, x);
        }
        return r;
    }

    /** 刪掉長度超過 max 的字，回傳刪了幾個。 */
    public static int removeLong(ArrayList<String> list, int max) {
        int removed = 0;
        for (int i = list.size() - 1; i >= 0; i--) {
            if (list.get(i).length() > max) {
                list.remove(i);
                removed++;
            }
        }
        return removed;
    }

    /** 最小的搬到最前面，其他順序不變。[5, 1, 3] → [1, 5, 3]。空的就不用動。 */
    public static void moveSmallest(ArrayList<Integer> list) {
        int min = 0;
        for (int i = 1; i < list.size(); i++) {
            if (list.get(i) < list.get(min)) {
                min = i;
            }
        }
        if (list.size() > 0) {
            list.add(0, list.remove(min));
        }
    }

    /** 第一個 from 換成 to。有換到回傳 true。 */
    public static boolean replace(ArrayList<Integer> list, int from, int to) {
        for (int i = 0; i < list.size(); i++) {
            if (list.get(i).equals(from)) {
                list.set(i, to);
                return true;
            }
        }
        return false;
    }

    /** list 已經由小到大。把 x 插進去，插完還是由小到大。 */
    public static void insertSorted(ArrayList<Integer> list, int x) {
        int i = 0;
        while (i < list.size() && list.get(i) < x) {
            i++;
        }
        list.add(i, x);
    }
}

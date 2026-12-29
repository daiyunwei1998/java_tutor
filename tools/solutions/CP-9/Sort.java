import java.util.ArrayList;

public class Sort {

    /** 選擇排序，由小到大。直接改 a。 */
    public static void selection(int[] a) {
        for (int i = 0; i < a.length - 1; i++) {
            int min = i;
            for (int j = i + 1; j < a.length; j++) {
                if (a[j] < a[min]) min = j;
            }
            int temp = a[i];
            a[i] = a[min];
            a[min] = temp;
        }
    }

    /** 插入排序，由小到大。直接改 a。 */
    public static void insertion(int[] a) {
        for (int i = 1; i < a.length; i++) {
            int x = a[i];
            int j = i - 1;
            while (j >= 0 && a[j] > x) {
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = x;
        }
    }

    /** 選擇排序，換成 ArrayList 和 String，照字母順序。 */
    public static void selection(ArrayList<String> list) {
        for (int i = 0; i < list.size() - 1; i++) {
            int min = i;
            for (int j = i + 1; j < list.size(); j++) {
                if (list.get(j).compareTo(list.get(min)) < 0) min = j;
            }
            String temp = list.get(i);
            list.set(i, list.get(min));
            list.set(min, temp);
        }
    }
}

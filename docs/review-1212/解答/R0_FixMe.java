import java.util.ArrayList;                                   // 錯 1：少 import

/*
 * R0 找錯快攻：解答（13 個錯，註解標在每一行）
 */
public class R0_FixMe {
    public static void main(String[] args) {
        String name = "Maffin";                                // 錯 2：字串要引號
        int age = 17;                                          // 錯 3：少分號
        System.out.println(name + " is " + age);               // 錯 4：Name → name（大小寫）
        int total = 7;
        double avg = total / 2.0;                              // 錯 5：int / int 會截掉小數
        System.out.println("avg = " + avg);

        int x = 5;
        if (x == 5) {                                          // 錯 6：= 是指定，== 才是比較
            System.out.println("x is 5");
        }
        if (0 <= x && x <= 10) {                               // 錯 7：要拆成兩個條件
            System.out.println("x is between 0 and 10");
        }

        for (int i = 1; i <= 5; i++) {                         // 錯 8：< 5 少印 5
            System.out.print(i + " ");
        }
        System.out.println();
        int n = 3;
        while (n > 0) {
            System.out.print(n + " ");
            n--;                                               // 錯 9：沒有 n-- 會無窮迴圈
        }
        System.out.println();

        int[] arr = {1, 3, 5, 7};
        for (int i = arr.length - 1; i >= 0; i--) {            // 錯 10：最後一個 index 是 length - 1
            System.out.print(arr[i] + " ");
        }
        System.out.println();

        ArrayList<Integer> list = new ArrayList<Integer>();    // 錯 11：要用 Integer，不能用 int
        list.add(4);
        list.add(9);
        for (int i = 0; i < list.size(); i++) {                // 錯 12：ArrayList 用 size()
            System.out.print(list.get(i) + " ");               // 錯 13：ArrayList 用 get(i)
        }
        System.out.println();
    }
}

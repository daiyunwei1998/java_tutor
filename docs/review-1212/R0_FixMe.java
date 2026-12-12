/*
 * R0 找錯快攻
 * 這支程式有 13 個錯。修到可以跑，而且輸出跟最下面一模一樣。
 * 小心：其中一個錯會讓程式停不下來（按 Stop）。
 */
public class R0_FixMe {
    public static void main(String[] args) {
        // Part 1：變數
        String name = Maffin;
        int age = 17
        System.out.println(Name + " is " + age);
        int total = 7;
        double avg = total / 2;
        System.out.println("avg = " + avg);

        // Part 2：if
        int x = 5;
        if (x = 5) {
            System.out.println("x is 5");
        }
        if (0 <= x <= 10) {
            System.out.println("x is between 0 and 10");
        }

        // Part 3：迴圈，印 1 2 3 4 5，再印 3 2 1
        for (int i = 1; i < 5; i++) {
            System.out.print(i + " ");
        }
        System.out.println();
        int n = 3;
        while (n > 0) {
            System.out.print(n + " ");
        }
        System.out.println();

        // Part 4：陣列，倒著印
        int[] arr = {1, 3, 5, 7};
        for (int i = arr.length; i >= 0; i--) {
            System.out.print(arr[i] + " ");
        }
        System.out.println();

        // Part 5：ArrayList
        ArrayList<int> list = new ArrayList<int>();
        list.add(4);
        list.add(9);
        for (int i = 0; i < list.length; i++) {
            System.out.print(list[i] + " ");
        }
        System.out.println();
    }
}

/* 正確輸出：
Maffin is 17
avg = 3.5
x is 5
x is between 0 and 10
1 2 3 4 5
3 2 1
7 5 3 1
4 9
*/

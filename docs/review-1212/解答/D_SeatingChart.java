/*
 * D 座位表（Unit 9）
 * 把 // TODO 換成你的程式。按 Run 看 ✅ / ❌。
 */
public class D_SeatingChart {

    // 1. 建一個 3x3 的 int 陣列，依序放 0 到 8：
    //    0 1 2
    //    3 4 5
    //    6 7 8
    public static int[][] makeTable() {
        int[][] table = new int[3][3];
        int n = 0;
        for (int r = 0; r < 3; r++) {
            for (int c = 0; c < 3; c++) {
                table[r][c] = n;
                n++;
            }
        }
        return table;
    }

    // 2. 用 { } 直接建座位表（不要用 new）：
    //    第 1 排：Brice  Marvin  Anna
    //    第 2 排：Kevin  Mia     Leo
    public static String[][] makeSeats() {
        String[][] seats = {{"Brice", "Marvin", "Anna"}, {"Kevin", "Mia", "Leo"}};
        return seats;
    }

    // 3. 回傳 "rows: 2, cols: 3"
    public static String size(String[][] g) {
        return "rows: " + g.length + ", cols: " + g[0].length;
    }

    // 4. 一排一排印出所有名字，每排一行。
    //    例：Brice Marvin Anna
    //        Kevin Mia Leo
    public static void printAll(String[][] g) {
        for (String[] row : g) {
            for (String name : row) System.out.print(name + " ");
            System.out.println();
        }
    }

    // 5. 有幾個 v？
    public static int countValue(int[][] t, int v) {
        int count = 0;
        for (int r = 0; r < t.length; r++) {
            for (int c = 0; c < t[0].length; c++) {
                if (t[r][c] == v) count++;
            }
        }
        return count;
    }

    // 6. 第 row 排的總和（row 從 0 開始）。
    public static int rowSum(int[][] t, int row) {
        int sum = 0;
        for (int c = 0; c < t[row].length; c++) sum += t[row][c];
        return sum;
    }

    // 7. 對角線 [0][0]、[1][1]、[2][2]… 的總和。
    public static int diagonalSum(int[][] t) {
        int sum = 0;
        for (int i = 0; i < t.length; i++) sum += t[i][i];
        return sum;
    }

    // 8. 把所有 oldName 換成 newName。
    public static void replace(String[][] g, String oldName, String newName) {
        for (int r = 0; r < g.length; r++) {
            for (int c = 0; c < g[r].length; c++) {
                if (g[r][c].equals(oldName)) g[r][c] = newName;
            }
        }
    }

    // ===== 測試（不用改） =====
    public static void main(String[] args) {
        int[][] t = makeTable();
        check("1 makeTable", t[0][0] + " " + t[1][2] + " " + t[2][2], "0 5 8");

        String[][] seats = makeSeats();
        check("2 makeSeats：第 2 排第 3 個", seats[1][2], "Leo");
        check("3 size", size(seats), "rows: 2, cols: 3");

        System.out.println("4 應該是：Brice Marvin Anna / Kevin Mia Leo");
        printAll(seats);

        int[][] nums = {{7, 2, 3}, {4, 7, 6}, {1, 9, 5}};
        check("5 countValue（幾個 7）", countValue(nums, 7), 2);
        check("6 rowSum（第 2 排）", rowSum(nums, 1), 17);
        check("7 diagonalSum", diagonalSum(nums), 19);

        replace(seats, "Mia", "Sara");
        check("8 replace", seats[1][1], "Sara");
    }

    static void check(String name, Object actual, Object expected) {
        if (expected.equals(actual)) System.out.println("✅ " + name);
        else System.out.println("❌ " + name + "：你的是 " + actual + "，應該是 " + expected);
    }
}

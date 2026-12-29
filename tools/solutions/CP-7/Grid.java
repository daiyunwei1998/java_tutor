public class Grid {

    /** 做一個 rows 列 cols 欄的陣列，從 0 開始一格一格編號。(2, 3) → {{0, 1, 2}, {3, 4, 5}} */
    public static int[][] numbered(int rows, int cols) {
        int[][] m = new int[rows][cols];
        int n = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                m[r][c] = n;
                n++;
            }
        }
        return m;
    }

    /** x 出現幾次？用 for-each 寫。 */
    public static int count(int[][] m, int x) {
        int n = 0;
        for (int[] row : m) {
            for (int v : row) {
                if (v == x) {
                    n++;
                }
            }
        }
        return n;
    }

    /** 第 c 欄的和。 */
    public static int colSum(int[][] m, int c) {
        int sum = 0;
        for (int r = 0; r < m.length; r++) {
            sum += m[r][c];
        }
        return sum;
    }

    /** 哪一「列」的和最大？回傳位置。一樣大選前面的。和可能是負的。 */
    public static int biggestRow(int[][] m) {
        int best = 0;
        int most = Integer.MIN_VALUE;
        for (int r = 0; r < m.length; r++) {
            int sum = 0;
            for (int c = 0; c < m[r].length; c++) {
                sum += m[r][c];
            }
            if (sum > most) {
                most = sum;
                best = r;
            }
        }
        return best;
    }

    /** 每一個 from 都換成 to，回傳換了幾個。格子可能是 null。 */
    public static int replace(String[][] m, String from, String to) {
        int n = 0;
        for (int r = 0; r < m.length; r++) {
            for (int c = 0; c < m[0].length; c++) {
                if (from.equals(m[r][c])) {
                    m[r][c] = to;
                    n++;
                }
            }
        }
        return n;
    }

    /** 對角線（左上往右下）的和。列和欄可能不一樣多。 */
    public static int diagonal(int[][] m) {
        int sum = 0;
        for (int i = 0; i < m.length && i < m[0].length; i++) {
            sum += m[i][i];
        }
        return sum;
    }
}

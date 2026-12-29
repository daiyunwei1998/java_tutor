public class Sales {

    // 全部加總
    static int total(int[][] g) {
        int sum = 0;
        // TODO 1：外圈 i 走每一列：i < g.length
        // TODO 2：內圈 j 走這一列的每一格：j < g[i].length，加上 g[i][j]
        for (int i = 0; i < g.length; i++) {
            for (int j = 0; j < g[i].length; j++) {
                sum += g[i][j];
            }
        }
        return sum;
    }

    // 第 row 列的總和（一間店）：只有 j 在動
    static int rowSum(int[][] g, int row) {
        int sum = 0;
        // TODO 3
        for (int j = 0; j < g[row].length; j++) { sum += g[row][j]; }
        return sum;
    }

    // 第 col 欄的總和（一天）：只有 i 在動
    static int colSum(int[][] g, int col) {
        int sum = 0;
        // TODO 4
        for (int i = 0; i < g.length; i++) { sum += g[i][col]; }
        return sum;
    }

    public static void main(String[] args) {
        int[][] g = {
            {5, 8, 3},
            {4, 6, 7}
        };
        System.out.println(total(g));
        System.out.println(rowSum(g, 1));
        System.out.println(colSum(g, 0));
    }
}

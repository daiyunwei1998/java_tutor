public class FindBugs {

    // 應該得到 "583467"，卻越界。列和欄反了。
    static String flat(int[][] g) {
        String r = "";
        for (int i = 0; i < g.length; i++) {
            for (int j = 0; j < g[i].length; j++) {
                r = r + g[i][j];
            }
        }
        return r;
    }
}

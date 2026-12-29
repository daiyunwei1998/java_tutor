/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. 應該是 0.5，卻得到 0.0
    static double half() {
        return 1 / 2.0;
    }

    // 2. average(35, 40) 應該是 37.5，卻得到 37.0
    static double average(int a, int b) {
        return (a + b) / 2.0;
    }

    // 3. lastDigit(17) 應該是 7，卻得到 1
    static int lastDigit(int n) {
        return n % 10;
    }
}

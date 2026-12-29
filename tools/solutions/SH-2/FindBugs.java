/* 每個方法只有 1 個錯。 */
public class FindBugs {

    // 1. shout("tea") 應該是 "TEA"，卻得到 "tea"
    static String shout(String name) {
        name = name.toUpperCase();
        return name;
    }

    // 2. first4("Milk Tea") 應該是 "Milk"，卻得到 "Mil"
    static String first4(String s) {
        return s.substring(0, 4);
    }

    // 3. next("35") 應該是 36，卻得到 351
    static int next(String s) {
        return Integer.parseInt(s) + 1;
    }
}

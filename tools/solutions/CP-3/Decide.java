public class Decide {

    /** day：0 是星期日，1 到 5 是平日，6 是星期六。
     *  平常：平日 "7:00"，週末 "10:00"。放假（vacation）：平日 "10:00"，週末 "off"。 */
    public static String alarm(int day, boolean vacation) {
        boolean weekend = day == 0 || day == 6;
        if (vacation) {
            if (weekend) {
                return "off";
            }
            return "10:00";
        }
        if (weekend) {
            return "10:00";
        }
        return "7:00";
    }

    /** 低於 30："freezing"，低於 50："cold"，低於 90："nice"，其他："hot" */
    public static String weather(int temp) {
        if (temp < 30) {
            return "freezing";
        } else if (temp < 50) {
            return "cold";
        } else if (temp < 90) {
            return "nice";
        } else {
            return "hot";
        }
    }

    /** 功課做完了，而且有車或可以走路，才能出門。 */
    public static boolean canGo(boolean homework, boolean ride, boolean walk) {
        return homework && (ride || walk);
    }

    /** canGo 的相反。只能用 !homework、!ride、!walk，不可以寫 !( ... )。 */
    public static boolean mustStay(boolean homework, boolean ride, boolean walk) {
        return !homework || (!ride && !walk);
    }
}

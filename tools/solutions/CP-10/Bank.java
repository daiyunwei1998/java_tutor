import java.util.ArrayList;

public class Bank {

    /** 錢最多的帳戶。用 compareTo。一樣多選前面的。至少有一個。 */
    public static BankAccount richest(ArrayList<BankAccount> all) {
        BankAccount best = all.get(0);
        for (BankAccount b : all) {
            if (b.compareTo(best) > 0) {
                best = b;
            }
        }
        return best;
    }

    /** 裡面有幾個 SavingsAccount？ */
    public static int countSavings(ArrayList<BankAccount> all) {
        int n = 0;
        for (BankAccount b : all) {
            if (b instanceof SavingsAccount) {
                n++;
            }
        }
        return n;
    }
}

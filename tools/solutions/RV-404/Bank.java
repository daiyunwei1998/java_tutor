import java.util.ArrayList;

public class Bank {
    // 12. bank 裡面有幾個是 SavingsAccount？（提示：instanceof）
    public static int countSavings(ArrayList<Account> bank) {
        int count = 0;
        for (Account acc : bank) {
            if (acc instanceof SavingsAccount) count++;
        }
        return count;
    }


    /** ▶ Run：猜猜看每一行會印什麼，再按 Run。 */
    public static void main(String[] args) {
        ArrayList<Account> bank = new ArrayList<Account>();
        bank.add(new Account("Maffin", 60));
        bank.add(new SavingsAccount("Leo", 1000, 0.05));
        bank.add(new SavingsAccount("Mia", 200, 0.1));
        for (Account a : bank) {
            System.out.println(a);
        }
        System.out.println("countSavings = " + countSavings(bank));
        System.out.println("Account.getCount() = " + Account.getCount());
    }
}

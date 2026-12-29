public class BankAccount {
    private String name;
    private int number;
    private double balance;
    private static int made = 0;

    /** 三個欄位都存好，並讓 made 多 1。 */
    public BankAccount(String name, int number, double balance) {
        this.name = name;
        this.number = number;
        this.balance = balance;
        made++;
    }

    /** 沒給錢就是 0 元。叫上面那個 constructor 做，不要重寫。 */
    public BankAccount(String name, int number) {
        this(name, number, 0);
    }

    public String getName() {
        return name;
    }

    public double getBalance() {
        return balance;
    }

    /** 一共做了幾個帳戶。 */
    public static int getMade() {
        return made;
    }

    /** 換名字。null 或空字串就不改。 */
    public void setName(String name) {
        if (name != null && name.length() > 0) {
            this.name = name;
        }
    }

    /** 存錢。amount 大於 0 才存。有存回傳 true。 */
    public boolean deposit(double amount) {
        if (amount <= 0) {
            return false;
        }
        balance += amount;
        return true;
    }

    /** 領錢。amount 大於 0，而且錢夠，才能領。有領回傳 true。 */
    public boolean withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            return true;
        }
        return false;
    }

    /** 例如 "Amy #7: 100.0" */
    public String toString() {
        return name + " #" + number + ": " + balance;
    }
}

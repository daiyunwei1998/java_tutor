import java.util.ArrayList;

/*
 * C 銀行帳戶（Unit 6、10）
 * Part 1 寫 Account，Part 2 寫 SavingsAccount extends Account。
 * 把 // TODO 換成你的程式。按 Run 看 ✅ / ❌。
 */
public class C_Bank {

    // ===== 測試（不用改） =====
    public static void main(String[] args) {
        Account a = new Account("Maffin");
        Account b = new Account("Amy", 100);
        check("1 建構子 Account(owner)", a.getOwner() + " " + a.getBalance(), "Maffin 0.0");
        check("1 建構子 Account(owner, balance)", b.getOwner() + " " + b.getBalance(), "Amy 100.0");

        a.deposit(50);
        a.deposit(-20);
        check("2 deposit（負數不能存）", a.getBalance(), 50.0);
        a.deposit(10, "gift");
        check("3 deposit(amount, note)", a.getBalance(), 60.0);

        check("4 withdraw 成功", b.withdraw(30), true);
        check("4 withdraw 錢不夠", b.withdraw(500), false);
        check("4 withdraw 後餘額", b.getBalance(), 70.0);

        check("5 toString", b.toString(), "Amy: $70.0");
        check("6 equals（同名字）", new Account("Amy").equals(b), true);
        check("6 equals（不同名字）", a.equals(b), false);
        check("7 compareTo（a 60 < b 70）", a.compareTo(b) < 0, true);

        SavingsAccount s = new SavingsAccount("Leo", 1000, 0.05);
        check("8 SavingsAccount 建構子", s.getOwner() + " " + s.getBalance(), "Leo 1000.0");
        s.addInterest();
        check("9 addInterest", s.getBalance(), 1050.0);
        check("10 toString（加上 rate）", s.toString(), "Leo: $1050.0 (rate 0.05)");
        check("11 withdraw 超過 500 不行", s.withdraw(600), false);
        check("11 withdraw 500 以內", s.withdraw(50), true);
        check("11 withdraw 後餘額", s.getBalance(), 1000.0);

        ArrayList<Account> bank = new ArrayList<Account>();
        bank.add(a);
        bank.add(b);
        bank.add(s);
        bank.add(new SavingsAccount("Mia", 200, 0.1));
        check("12 countSavings", countSavings(bank), 2);
        check("13 static count（總共開了幾個帳戶）", Account.getCount(), 5);

        System.out.println("\n14 印出每個帳戶（猜猜看每行會長什麼樣子，再看答案）：");
        for (Account acc : bank) System.out.println(acc);
    }

    // 12. bank 裡面有幾個是 SavingsAccount？（提示：instanceof）
    public static int countSavings(ArrayList<Account> bank) {
        int count = 0;
        for (Account acc : bank) {
            if (acc instanceof SavingsAccount) count++;
        }
        return count;
    }

    static void check(String name, Object actual, Object expected) {
        if (actual.equals(expected)) System.out.println("✅ " + name);
        else System.out.println("❌ " + name + "：你的是 " + actual + "，應該是 " + expected);
    }
}

// ================= Part 1：Account =================
class Account {
    // 欄位：owner（名字）、balance（餘額）
    // 還要一個 static 的 count：記錄總共開了幾個帳戶
    private String owner;
    private double balance;
    private static int count = 0;

    // 1. 兩個建構子。每建一個帳戶，count 加 1。
    //    Account("Maffin") → 餘額 0（提示：用 this(...) 呼叫另一個建構子）
    public Account(String owner) {
        this(owner, 0);
    }

    public Account(String owner, double balance) {
        this.owner = owner;
        this.balance = balance;
        count++;
    }

    // getter
    public String getOwner() {
        return owner;
    }

    public double getBalance() {
        return balance;
    }

    public static int getCount() {
        return count;
    }

    // 2. 存錢。amount <= 0 就不存。
    public void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    // 3. 一樣是存錢，但多印一行：「note: gift」（overload）
    public void deposit(double amount, String note) {
        System.out.println("note: " + note);
        deposit(amount);
    }

    // 4. 領錢。錢夠才領，回傳 true；不夠回傳 false。
    //    在這裡寫 precondition / postcondition 的註解：
    //    Precondition:
    //    Postcondition:
    public boolean withdraw(double amount) {
        if (amount > balance) return false;
        balance -= amount;
        return true;
    }

    // 5. 回傳 "Amy: $70.0"
    public String toString() {
        return owner + ": $" + balance;
    }

    // 6. 名字一樣就算相等。
    public boolean equals(Object other) {
        Account o = (Account) other;
        return owner.equals(o.owner);
    }

    // 7. 比餘額：我比較少回傳負數，比較多回傳正數，一樣回傳 0。
    public int compareTo(Account other) {
        if (balance < other.balance) return -1;
        if (balance > other.balance) return 1;
        return 0;
    }

    // 找錯：把下面 4 行的註解拿掉會編譯錯誤。為什麼？修好它（月費 5 元）。
    // public void monthlyFee() {
    //     if (balance > 0) { double fee = 5; }
    //     balance = balance - fee;
    // }
}

// ================= Part 2：SavingsAccount =================
// 8. SavingsAccount 是一種 Account，多一個 rate（利率）。
class SavingsAccount extends Account {
    // 欄位：rate
    private double rate;

    // 建構子：用 super(...) 設定 owner 和 balance，再設定 rate
    public SavingsAccount(String owner, double balance, double rate) {
        super(owner, balance);
        this.rate = rate;
    }

    // 9. 加利息：餘額 × rate。（balance 是 private，你要怎麼改它？）
    public void addInterest() {
        deposit(getBalance() * rate);
    }

    // 10. 回傳 "Leo: $1050.0 (rate 0.05)"。要用 super.toString()。
    public String toString() {
        return super.toString() + " (rate " + rate + ")";
    }

    // 11. 一次最多領 500。超過回傳 false；沒超過就用 Account 原本的 withdraw。
    public boolean withdraw(double amount) {
        if (amount > 500) return false;
        return super.withdraw(amount);
    }
}

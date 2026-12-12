/** Part 1：Account（Unit 6） */
public class Account {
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

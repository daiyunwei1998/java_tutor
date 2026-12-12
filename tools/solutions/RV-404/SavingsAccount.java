/** Part 2：SavingsAccount（Unit 10） */
// 8. SavingsAccount 是一種 Account，多一個 rate（利率）。
public class SavingsAccount extends Account {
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

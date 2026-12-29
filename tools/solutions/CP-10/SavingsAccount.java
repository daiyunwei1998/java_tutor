public class SavingsAccount extends BankAccount {
    private double rate;

    /** 名字和錢交給父類別存，rate 自己存。 */
    public SavingsAccount(String name, double balance, double rate) {
        super(name, balance);
        this.rate = rate;
    }

    /** 加一次利息：錢乘以 rate。 */
    public void addInterest() {
        deposit(getBalance() * rate);
    }

    /** 加 years 次利息。 */
    public void addInterest(int years) {
        for (int i = 0; i < years; i++) {
            addInterest();
        }
    }

    @Override
    public double fee() {
        return 0;
    }

    @Override
    public String toString() {
        return super.toString() + " (savings)";
    }
}

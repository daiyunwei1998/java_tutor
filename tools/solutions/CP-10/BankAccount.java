public class BankAccount implements Comparable<BankAccount> {
    private String name;
    private double balance;

    public BankAccount(String name, double balance) {
        this.name = name;
        this.balance = balance;
    }

    public String getName() { return name; }
    public double getBalance() { return balance; }

    public void deposit(double amount) {
        balance += amount;
    }

    public double fee() {
        return 5;
    }

    public double afterFee() {
        return balance - fee();
    }

    public String toString() {
        return name + ": " + balance;
    }

    /** 名字一樣，錢也一樣，就算相等。 */
    @Override
    public boolean equals(Object o) {
        if (!(o instanceof BankAccount)) {
            return false;
        }
        BankAccount other = (BankAccount) o;
        return name.equals(other.name) && balance == other.balance;
    }

    /** 錢比 other 少：負數。一樣：0。比較多：正數。 */
    public int compareTo(BankAccount other) {
        if (balance < other.balance) {
            return -1;
        } else if (balance > other.balance) {
            return 1;
        }
        return 0;
    }
}

public class BestOf extends ScoreBoard {
    private int bonus;

    public BestOf(String name, int size, int bonus) {
        super(name, size);
        this.bonus = bonus;
    }

    public BestOf(String name) {
        this(name, 2, 0);
    }

    public void add(int score, int times) {
        for (int i = 0; i < times; i++) {
            add(score);
        }
    }

    @Override
    public double average() {
        if (getCount() < 2) {
            return super.average() + bonus;
        }
        double sum = super.average() * getCount() - lowest();
        return sum / (getCount() - 1) + bonus;
    }

    @Override
    public String toString() {
        return super.toString() + " (best)";
    }
}

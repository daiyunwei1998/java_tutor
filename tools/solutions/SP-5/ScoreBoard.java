public class ScoreBoard implements Comparable<ScoreBoard> {
    private String name;
    private int[] scores;
    private int count;
    private static int made = 0;

    public ScoreBoard(String name, int size) {
        this.name = name;
        scores = new int[size];
        count = 0;
        made++;
    }

    public ScoreBoard(String name) {
        this(name, 2);
    }

    public void add(int score) {
        if (count == scores.length) {
            int[] bigger = new int[scores.length * 2];
            for (int i = 0; i < count; i++) {
                bigger[i] = scores[i];
            }
            scores = bigger;
        }
        scores[count] = score;
        count++;
    }

    public double average() {
        if (count == 0) {
            return 0;
        }
        int sum = 0;
        for (int i = 0; i < count; i++) {
            sum += scores[i];
        }
        return (double) sum / count;
    }

    public int rounded() {
        return (int) (average() + 0.5);
    }

    public int lowestIndex(int from) {
        int low = from;
        for (int i = from + 1; i < count; i++) {
            if (scores[i] < scores[low]) {
                low = i;
            }
        }
        return low;
    }

    public int lowest() { return scores[lowestIndex(0)]; }

    public String getName() { return name; }
    public int getCount() { return count; }
    public static int getMade() { return made; }
    public String toString() { return name + ": " + rounded(); }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof ScoreBoard)) {
            return false;
        }
        ScoreBoard other = (ScoreBoard) o;
        return name.equals(other.name) && rounded() == other.rounded();
    }

    public int compareTo(ScoreBoard other) {
        return rounded() - other.rounded();
    }
}

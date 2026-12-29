public class ScoreBoard {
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

    public int sumAbove(int min) {
        int sum = 0;
        for (int i = 0; i < count; i++) {
            if (scores[i] >= min) {
                sum += scores[i];
            }
        }
        return sum;
    }

    public String list(int start, int step) {
        String r = "";
        for (int i = start; i >= 0 && i < count; i += step) {
            r += scores[i] + " ";
        }
        return r;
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

    public void sort() {
        for (int i = 0; i < count - 1; i++) {
            int low = lowestIndex(i);
            int temp = scores[i];
            scores[i] = scores[low];
            scores[low] = temp;
        }
    }

    public String getName() { return name; }
    public int getCount() { return count; }
    public static int getMade() { return made; }

    public void setName(String name) {
        if (name != null && name.length() > 0) {
            this.name = name;
        }
    }

    public boolean setScore(int i, int score) {
        if (i < 0 || i >= count || score < 0 || score > 100) {
            return false;
        }
        scores[i] = score;
        return true;
    }

    public static int randomScore() {
        return (int) (Math.random() * 101);
    }

    public String toString() { return name + ": " + rounded(); }
}

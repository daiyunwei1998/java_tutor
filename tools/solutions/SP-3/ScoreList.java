import java.util.ArrayList;

public class ScoreList {
    private ArrayList<Integer> scores;

    public ScoreList(int[] start) {
        scores = new ArrayList<Integer>();
        for (int s : start) {
            scores.add(s);
        }
    }

    public int removeBelow(int min) {
        int removed = 0;
        for (int i = scores.size() - 1; i >= 0; i--) {
            if (scores.get(i) < min) {
                scores.remove(i);
                removed++;
            }
        }
        return removed;
    }

    public void rotate() {
        if (scores.size() > 0) {
            scores.add(scores.remove(0));
        }
    }

    public void lowestToFront() {
        int low = 0;
        for (int i = 1; i < scores.size(); i++) {
            if (scores.get(i) < scores.get(low)) {
                low = i;
            }
        }
        if (scores.size() > 0) {
            scores.add(0, scores.remove(low));
        }
    }

    public boolean replace(int oldScore, int newScore) {
        for (int i = 0; i < scores.size(); i++) {
            if (scores.get(i).equals(oldScore)) {
                scores.set(i, newScore);
                return true;
            }
        }
        return false;
    }

    public void insertSorted(int score) {
        int i = 0;
        while (i < scores.size() && scores.get(i) < score) {
            i++;
        }
        scores.add(i, score);
    }

    public ArrayList<Integer> backwards() {
        ArrayList<Integer> r = new ArrayList<Integer>();
        for (int s : scores) {
            r.add(0, s);
        }
        return r;
    }

    public String toString() { return "" + scores; }
}

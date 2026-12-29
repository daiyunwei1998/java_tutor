import java.util.ArrayList;

public class Contest {

    public static ScoreBoard winner(ArrayList<ScoreBoard> all) {
        ScoreBoard best = all.get(0);
        for (ScoreBoard b : all) {
            if (b.compareTo(best) > 0) {
                best = b;
            }
        }
        return best;
    }

    public static int countBestOf(ArrayList<ScoreBoard> all) {
        int count = 0;
        for (ScoreBoard b : all) {
            if (b instanceof BestOf) {
                count++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        ArrayList<ScoreBoard> all = new ArrayList<ScoreBoard>();
        ScoreBoard amy = new ScoreBoard("Amy", 2);
        BestOf bo = new BestOf("Bo", 2, 0);
        amy.add(90);
        amy.add(60);
        bo.add(90);
        bo.add(60);
        all.add(amy);
        all.add(bo);
        for (ScoreBoard b : all) {
            System.out.println(b);
        }
        System.out.println("winner: " + winner(all).getName());
    }
}

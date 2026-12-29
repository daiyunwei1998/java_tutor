public class Seats {
    private String[][] seats;

    public Seats(int rows, int cols) {
        seats = new String[rows][cols];
    }

    public Seats(String[][] start) {
        seats = start;
    }

    public boolean sit(String name) {
        for (int r = 0; r < seats.length; r++) {
            for (int c = 0; c < seats[0].length; c++) {
                if (seats[r][c] == null) {
                    seats[r][c] = name;
                    return true;
                }
            }
        }
        return false;
    }

    public String find(String name) {
        for (int r = 0; r < seats.length; r++) {
            for (int c = 0; c < seats[0].length; c++) {
                if (name.equals(seats[r][c])) {
                    return r + "," + c;
                }
            }
        }
        return "none";
    }

    public int inColumn(int col) {
        int count = 0;
        for (int r = 0; r < seats.length; r++) {
            if (seats[r][col] != null) {
                count++;
            }
        }
        return count;
    }

    public int fullestRow() {
        int best = 0;
        int most = -1;
        for (int r = 0; r < seats.length; r++) {
            int count = 0;
            for (String s : seats[r]) {
                if (s != null) {
                    count++;
                }
            }
            if (count > most) {
                most = count;
                best = r;
            }
        }
        return best;
    }

    public int rename(String oldName, String newName) {
        int changed = 0;
        for (int r = 0; r < seats.length; r++) {
            for (int c = 0; c < seats[0].length; c++) {
                if (oldName.equals(seats[r][c])) {
                    seats[r][c] = newName;
                    changed++;
                }
            }
        }
        return changed;
    }

    public String longestOnDiagonal() {
        String longest = "";
        for (int i = 0; i < seats.length && i < seats[0].length; i++) {
            if (seats[i][i] != null && seats[i][i].length() > longest.length()) {
                longest = seats[i][i];
            }
        }
        return longest;
    }
}

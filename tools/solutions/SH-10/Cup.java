public class Cup {
    private String flavor;
    private int ml;

    public Cup(String flavor, int ml) {
        this.flavor = flavor;
        this.ml = ml;
    }

    public void drink(int n) { ml -= n; }
    public int getMl() { return ml; }
    public String getFlavor() { return flavor; }
    public String label() { return flavor + " " + ml; }

    // TODO 5：把下面這行換成三行：
    //   if (!(o instanceof Cup)) { return false; }
    //   Cup other = (Cup) o;
    //   return flavor.equals(other.flavor) && ml == other.ml;
    public boolean equals(Object o) {
        if (!(o instanceof Cup)) { return false; }
        Cup other = (Cup) o;
        return flavor.equals(other.flavor) && ml == other.ml;
    }
}

import java.util.ArrayList;

public class Order {
    private ArrayList<Cup> cups = new ArrayList<Cup>();

    // TODO 1：客人點一杯，加在最後面
    public void addCup(Cup c) {
        cups.add(c);
    }

    // TODO 2：這杯要最先做，加在最前面（位置 0）
    public void addFirst(Cup c) {
        cups.add(0, c);
    }

    // TODO 3：總共幾杯
    public int count() {
        return cups.size();
    }

    // TODO 4：看第 i 杯
    public Cup getCup(int i) {
        return cups.get(i);
    }

    // TODO 5：第 i 杯換成 c
    public void change(int i, Cup c) {
        cups.set(i, c);
    }

    // TODO 6：取消第 i 杯，並回傳被取消的那杯
    public Cup cancel(int i) {
        return cups.remove(i);
    }

    // TODO 7：全部共幾 ml。不需要位置，用 for-each
    public int totalMl() {
        int total = 0;
        for (Cup c : cups) {
            total += c.getMl();
        }
        return total;
    }

    // TODO 8：每杯一行，前面加編號："1. tea 300\n2. milk 200\n"
    //         需要位置，用 for
    public String numbered() {
        String r = "";
        for (int i = 0; i < cups.size(); i++) {
            r += (i + 1) + ". " + cups.get(i).label() + "\n";
        }
        return r;
    }

    // TODO 9：這個口味在第幾個位置？找不到回傳 -1
    public int find(String flavor) {
        for (int i = 0; i < cups.size(); i++) {
            if (cups.get(i).getFlavor().equals(flavor)) { return i; }
        }
        return -1;
    }

    // TODO 10：刪掉所有 0 ml 的空杯，從後面往前
    public void removeEmpty() {
        for (int i = cups.size() - 1; i >= 0; i--) {
            if (cups.get(i).getMl() == 0) { cups.remove(i); }
        }
    }
}

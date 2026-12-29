public class Main {

    // TODO 1：把 null 換成 new Cup("tea", 300)
    static Cup makeTea() {
        return new Cup("tea", 300);
    }

    // TODO 2：做一杯 milk，200 ml
    static Cup makeMilk() {
        return new Cup("milk", 200);
    }

    public static void main(String[] args) {
        Cup a = makeTea();
        Cup b = makeMilk();
        System.out.println(a);
        System.out.println(b);
    }
}

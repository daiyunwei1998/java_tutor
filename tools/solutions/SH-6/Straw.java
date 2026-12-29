/* 找錯：new Straw("red").color 應該是 "red"，卻是 null。只有 1 個錯。 */
public class Straw {
    String color;

    public Straw(String color) {
        this.color = color;
    }
}

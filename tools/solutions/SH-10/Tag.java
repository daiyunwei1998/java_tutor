/* 找錯：清單裡有一樣的 Tag，contains 卻說沒有。只有 1 個錯。 */
public class Tag {
    private String name;

    public Tag(String name) { this.name = name; }

    public boolean equals(Object o) {
        if (!(o instanceof Tag)) { return false; }
        Tag other = (Tag) o;
        return name.equals(other.name);
    }
}

import type { WebTopic } from "./types";

/** Part IV · Data: databases and CRUD, data models, SQL, JDBC and SQL injection, ORM with Spring Data JPA. */
export const PART4: WebTopic[] = [
  {
    id: "database-crud",
    part: "p4",
    node: "db",
    adds: ["db"],
    title: "Databases, tables and CRUD",
    summary: "Create, Read, Update, Delete: the four things apps do with data, and how each lines up with an HTTP method and an SQL statement.",
    minutes: 12,
    sections: [
      {
        type: "markdown",
        md: `Why a database instead of variables in the server program? Two reasons you already know from Java:

- variables disappear when the program stops (like a method's local variables when it returns); a database **keeps data** across restarts.
- every user's requests must see **the same data**; a database is the one shared place.

A relational database stores data in **tables**: each row is like one object, each column like a field. Almost everything an app does with data is one of four operations, **CRUD**, and in a REST API each lines up with an HTTP method and an SQL statement:

| CRUD | HTTP | SQL |
|---|---|---|
| **C**reate | POST | \`INSERT\` |
| **R**ead | GET | \`SELECT\` |
| **U**pdate | PUT / PATCH | \`UPDATE\` |
| **D**elete | DELETE | \`DELETE\` |

Press the buttons and watch all three layers at once.`,
      },
      {
        type: "markdown",
        md: `## Every row needs an id: primary and foreign keys

How do you say "update **this** shift" if two shifts have the same title? Every table has a column whose value is **unique** for each row and never changes: the **primary key**, usually a number called \`id\` that the database generates. \`GET /api/shifts/3\` means "the row whose primary key is 3".

Rows in one table often point at rows in another. A sign-up belongs to a shift, so the \`signups\` table has a \`shift_id\` column holding a shift's id. A column like that is a **foreign key**. It is how tables are linked, and the next chapter is all about choosing them well.

| shifts.**id** | title | | signups.id | signups.**shift_id** | volunteer |
|---|---|---|---|---|---|
| 1 | Food bank: sorting | | 1 | **3** | Chen |
| 3 | Reading buddies | | | | |

Sign-up 1 points at shift 3 (Reading buddies) through its foreign key.`,
      },
      { type: "widget", widget: "crud-table" },
      {
        type: "quiz",
        id: "crud-quiz",
        title: "Check yourself",
        questions: [
          { q: "Delete the shift that has a signup. What happens to its signup row, and why?", options: ["It stays", "It is deleted too, so no signup points at a shift that no longer exists", "The delete fails"], answer: 1, explain: "Rows that refer to other rows must be cleaned up (or the delete refused); here the server deletes the signups first." },
          { q: "Which SQL statement does `PATCH /api/shifts/2` with `{\"slots\": 10}` run?", options: ["INSERT", "SELECT", "UPDATE … SET slots = 10 WHERE id = 2"], answer: 2, explain: "An update of one column in one row." },
        ],
      },
    ],
  },
  {
    id: "data-model",
    part: "p4",
    node: "db",
    title: "Designing the data model",
    summary: "From the nouns in your spec to tables, columns and the links between them. The same skill as designing classes, with a few new rules.",
    minutes: 15,
    sections: [
      {
        type: "markdown",
        md: `Before any SQL, decide **what the app must remember**. This is the most important design step of the whole project: if the data model is wrong, every page, endpoint and query built on top of it is wrong too. It is also a skill you already have: deciding the **fields of a class**.

## Step 1: the nouns become tables

Read your spec and underline the nouns that the app must keep track of:

> *A **volunteer** can sign up for a **shift**. Each shift has a title, a date, a place and a number of slots. The coordinator sees who signed up and logs the **hours** each volunteer worked.*

Each important noun becomes an **entity**: a class in Java, a **table** in the database. Here: \`Volunteer\`, \`Shift\`, and the act of signing up, \`Signup\`.

## Step 2: the facts become columns

For each entity, list what must be remembered, with a type:

| Java field | Column | SQL type |
|---|---|---|
| \`Long id\` | \`id\` | \`INTEGER\` / \`BIGINT\`, primary key |
| \`String title\` | \`title\` | \`VARCHAR(100)\` (text, with a maximum length) |
| \`LocalDate shiftDate\` | \`shift_date\` | \`DATE\` |
| \`String location\` | \`location\` | \`VARCHAR(100)\` |
| \`int slots\` | \`slots\` | \`INTEGER\` |

Java uses \`camelCase\`; SQL usually uses \`snake_case\`. Spring Boot translates between them automatically (\`shiftDate\` ↔ \`shift_date\`).

## Step 3: link the tables with foreign keys

A volunteer can sign up for many shifts, and a shift has many volunteers. Where does that information go?

**Not like this:**

| id | title | volunteers |
|---|---|---|
| 3 | Reading buddies | Amy, Chen |

It looks easy, but now you cannot count sign-ups, find "all of Amy's shifts", or store Amy's hours, and if Amy changes her name you must find her inside every text cell. One cell should hold **one value**.

**Like this:** a separate \`signups\` table where **each row is one sign-up**, pointing at a volunteer and a shift by their ids:`,
      },
      {
        type: "markdown",
        md: `\`\`\`text
volunteers                 signups                         shifts
┌────┬───────┐            ┌────┬──────────┬──────────────┬───────┐            ┌────┬─────────────────┬───────┐
│ id │ name  │            │ id │ shift_id │ volunteer_id │ hours │            │ id │ title           │ slots │
├────┼───────┤            ├────┼──────────┼──────────────┼───────┤            ├────┼─────────────────┼───────┤
│ 1  │ Amy   │◄───────────│ 3  │    3     │      1       │   2   │───────────►│ 3  │ Reading buddies │   2   │
│ 3  │ Chen  │◄───────────│ 4  │    3     │      3       │   2   │───────────►│    │                 │       │
└────┴───────┘            └────┴──────────┴──────────────┴───────┘            └────┴─────────────────┴───────┘
\`\`\`

\`shift_id\` and \`volunteer_id\` are **foreign keys**: columns that hold another table's primary key. The database can enforce them, so a sign-up can never point at a shift that does not exist.

## The two relationships you will meet

- **One-to-many**: one shift has many sign-ups; each sign-up belongs to exactly one shift. **The foreign key goes on the "many" side** (\`signups.shift_id\`), because each sign-up row has room for exactly one shift id, while a shift row would need a list.
- **Many-to-many**: volunteers ↔ shifts. Relational databases do this with a **join table** in the middle that has two foreign keys: \`signups\`. A nice bonus: the join table can carry facts about the pair itself, like \`hours\`.

## Three habits of a good model

1. **Store each fact once.** Amy's email lives only in \`volunteers\`. Other tables refer to her by \`id\`. Then changing it is one update, and copies can never disagree.
2. **Do not store what you can compute.** "Free slots" = \`slots\` minus the number of sign-ups. Store the parts, compute the answer; a stored copy would drift out of date.
3. **Mark personal data.** \`email\` and \`phone\` are personal. Collect only what the app needs, and decide in the spec who may see it (the coordinator, not other volunteers).`,
      },
      {
        type: "quiz",
        id: "data-model-quiz",
        title: "Design decisions",
        questions: [
          {
            q: "Where should the foreign key go for \"a shift has many sign-ups\"?",
            options: ["A `signup_ids` column in shifts", "A `shift_id` column in signups", "Both"],
            answer: 1,
            explain: "The 'many' side holds the key: each sign-up row stores one shift id.",
          },
          {
            q: "Why not store the volunteer's name in every sign-up row instead of `volunteer_id`?",
            options: ["Names are too long for SQL", "The same fact would be stored many times; renaming Amy would mean finding every copy, and two Amys could not be told apart", "There is no reason, it is better"],
            answer: 1,
            explain: "Store each fact once and refer to it by id.",
          },
          {
            q: "The coordinator wants to see \"free slots\" for each shift. What do you store?",
            options: ["A free_slots column, updated on each sign-up", "Nothing extra: compute slots minus the count of sign-ups when asked"],
            answer: 1,
            explain: "A stored copy can drift out of date (a failed update, a deleted sign-up). Compute it; the SQL chapter shows how.",
          },
          {
            q: "Which Java type fits the `shift_date` column?",
            options: ["String", "LocalDate", "int"],
            answer: 1,
            explain: "java.time.LocalDate is a date without a time, exactly like SQL's DATE.",
          },
          {
            q: "Volunteers ↔ shifts is a many-to-many relationship. How is it stored?",
            options: ["A list column in each table", "A join table (signups) with a foreign key to each side", "It cannot be stored in a relational database"],
            answer: 1,
            explain: "The join table turns one many-to-many into two one-to-many relationships.",
          },
        ],
      },
    ],
  },
  {
    id: "sql",
    part: "p4",
    node: "db",
    title: "SQL: asking the database questions",
    summary: "A real database runs in this page. Write SELECT, INSERT, UPDATE, DELETE, JOIN and GROUP BY queries against the volunteer data and check your answers.",
    minutes: 40,
    sections: [
      {
        type: "markdown",
        md: `**SQL** (Structured Query Language) is how programs talk to relational databases. In Part IV's last chapter you will meet an ORM that writes SQL for you, so why learn it by hand?

- The ORM's SQL is what actually runs. When something is slow or wrong, you read it in the logs, so you must be able to read SQL.
- Reports and questions like *"which shifts are full?"* are often easiest as one SQL query.
- Every back-end developer is expected to know it, and it has barely changed in 40 years: it will not go out of date.

SQL is **declarative**: you describe **what** you want, not **how** to loop to find it. Compare:

\`\`\`java
List<Shift> result = new ArrayList<>();
for (Shift s : shifts) {
    if (s.getSlots() > 3) result.add(s);
}
\`\`\`

\`\`\`sql
SELECT * FROM shifts WHERE slots > 3;
\`\`\`

The database decides how to find the rows (and with millions of rows, it does it much faster than a loop).

The playgrounds below run a **real database engine (SQLite) in your browser**. It has the three tables from the data-model chapter. Click a table name to see its data, write a query, press **Run**, then **Check** an exercise. Nothing you do here can break anything: **Reset data** brings everything back.`,
      },
      {
        type: "markdown",
        md: `## 1 · Reading: SELECT, WHERE, ORDER BY

\`\`\`sql
SELECT title, shift_date          -- which columns (* = all)
FROM shifts                       -- which table
WHERE slots > 3                   -- which rows (optional)
ORDER BY shift_date;              -- in what order (optional; ASC by default, or DESC)
\`\`\`

Useful conditions in \`WHERE\`: \`=\`, \`<>\` (not equal), \`<\`, \`>=\`, \`AND\`, \`OR\`, \`BETWEEN a AND b\`, \`LIKE 'A%'\` (text starting with A), \`IS NULL\`. Text and dates go in **single quotes**: \`'Amy'\`, \`'2026-12-06'\`.`,
      },
      { type: "widget", widget: "sql-playground", config: "select" },
      {
        type: "markdown",
        md: `## 2 · Changing data: INSERT, UPDATE, DELETE

\`\`\`sql
INSERT INTO shifts (title, shift_date, location, slots)
VALUES ('Beach clean-up', '2026-12-20', 'Sunset Beach', 5);   -- id is filled in automatically

UPDATE shifts SET slots = 8 WHERE id = 2;

DELETE FROM signups WHERE id = 8;
\`\`\``,
      },
      {
        type: "callout",
        tone: "warn",
        md: "**Always write the WHERE first.** `UPDATE shifts SET slots = 8;` without a WHERE changes **every** shift, and `DELETE FROM signups;` empties the whole table. There is no undo button in a real database. Try it here (Reset data fixes it), so you never do it there.",
      },
      { type: "widget", widget: "sql-playground", config: "write" },
      {
        type: "markdown",
        md: `## 3 · Combining tables: JOIN

The \`signups\` table only has ids. To show *names* and *titles*, **join** it with the tables those ids point to:

\`\`\`sql
SELECT v.name, s.title
FROM signups g
JOIN volunteers v ON v.id = g.volunteer_id
JOIN shifts s     ON s.id = g.shift_id;
\`\`\`

Read \`JOIN … ON\` as *"for each sign-up row, find the volunteer whose id equals its volunteer_id"*. The short names (\`g\`, \`v\`, \`s\`) are **aliases**, so you can say which table each column comes from.

A plain \`JOIN\` keeps only rows that have a match on both sides. A \`LEFT JOIN\` keeps **every** row of the left table, filling the missing side with \`NULL\`. You need it for questions like *"every shift, even those with no sign-ups yet"*.`,
      },
      { type: "widget", widget: "sql-playground", config: "join" },
      {
        type: "markdown",
        md: `## 4 · Summaries: COUNT, SUM, GROUP BY, HAVING

\`\`\`sql
SELECT s.title, COUNT(g.id) AS signed_up
FROM shifts s
LEFT JOIN signups g ON g.shift_id = s.id
GROUP BY s.id, s.title;
\`\`\`

\`GROUP BY\` puts the rows into one group per shift; \`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\` and \`MAX\` then compute one value per group. To filter **groups** (not rows), use \`HAVING\` after the \`GROUP BY\`: \`HAVING COUNT(g.id) >= s.slots\` keeps only full shifts. This is how you compute "free slots" instead of storing it.`,
      },
      { type: "widget", widget: "sql-playground", config: "group" },
      {
        type: "callout",
        tone: "info",
        md: "This playground uses **SQLite**. Your project will probably use **PostgreSQL** (or **MySQL**, which many courses use) online and **H2** while developing. Everything in this chapter works the same in all of them; they differ in details such as how ids are generated and some built-in functions.",
      },
    ],
  },
  {
    id: "sql-injection",
    part: "p4",
    node: "db",
    title: "SQL from Java safely: JDBC, SQL injection and PreparedStatement",
    summary: "Gluing user input into a SQL string lets an attacker rewrite your query. See it happen, then learn the one safe habit: parameters.",
    minutes: 20,
    sections: [
      {
        type: "markdown",
        md: `Your Java code has to send SQL to the database somehow. The basic Java API for that is **JDBC** (Java Database Connectivity): open a connection, send a SQL string, read the rows back.

\`\`\`java
try (Connection conn = dataSource.getConnection();
     Statement st = conn.createStatement();
     ResultSet rs = st.executeQuery("SELECT name, email FROM volunteers")) {
    while (rs.next()) {                       // one row at a time, like an iterator
        String name = rs.getString("name");
        String email = rs.getString("email");
        System.out.println(name + " " + email);
    }
}
\`\`\`

(The \`try (…)\` is try-with-resources: it closes the connection even if something throws.)

So far, so good. Now a feature: *"look up your contact details by typing your email"*. The obvious code glues the user's input into the SQL string:

\`\`\`java
String sql = "SELECT name, email, phone FROM volunteers WHERE email = '" + input + "'";
ResultSet rs = st.executeQuery(sql);
\`\`\`

It works for \`amy@example.org\`. But the database receives one string and cannot tell which part you wrote and which part the user typed. If the input contains a quote, **the user is writing SQL**. Try the presets below.`,
      },
      { type: "widget", widget: "injection-demo" },
      {
        type: "markdown",
        md: `## What just happened

With the input \`' OR '1'='1\`, the string becomes:

\`\`\`sql
SELECT name, email, phone FROM volunteers WHERE email = '' OR '1'='1'
\`\`\`

\`'1'='1'\` is true for every row, so the page shows **every volunteer's phone number** to a stranger. With \`UNION SELECT\`, the attacker reads a completely different table: the coordinators' login data. With other inputs, attackers can change or delete data. This is **SQL injection**, one of the most common and most damaging security bugs on the web, and it is caused by a single \`+\`.

## The fix: PreparedStatement with ? parameters

\`\`\`java
String sql = "SELECT name, email, phone FROM volunteers WHERE email = ?";   // ? = a slot for a value
try (PreparedStatement ps = conn.prepareStatement(sql)) {
    ps.setString(1, input);                 // fill slot 1 with the input, as a value
    try (ResultSet rs = ps.executeQuery()) {
        while (rs.next()) { /* ... */ }
    }
}
\`\`\`

The SQL and the value now travel **separately**. The database reads the SQL first, with a hole where the value goes, and then puts the input in the hole as plain data. Whatever the input contains, quotes and \`OR\` included, it can only ever be compared with \`email\`; it can never become part of the command. Switch the demo to **PreparedStatement** and try the attacks again.`,
      },
      {
        type: "callout",
        tone: "lead",
        md: "**The rule:** never build SQL by concatenating (`+`, `String.format`, `concat`) anything that came from outside your code. Always pass values as **parameters**. This is the way the Java documentation, Spring and the OWASP security guides all recommend.",
      },
      {
        type: "markdown",
        md: `## The same rule in every tool you will use

| Tool | Safe | Unsafe |
|---|---|---|
| JDBC | \`prepareStatement("… WHERE email = ?")\` + \`setString(1, input)\` | \`createStatement()\` + \`"… = '" + input + "'"\` |
| Spring \`JdbcTemplate\` | \`jdbc.query("… WHERE email = ?", mapper, input)\` | \`jdbc.query("… = '" + input + "'", mapper)\` |
| Spring Data JPA (next chapter) | \`findByEmail(input)\`, or \`@Query("… where v.email = :email")\` with \`@Param("email")\` | a query string built with \`+\` |

## Questions students always ask

**"Can I just remove the quotes from the input instead?"** Don't. Escaping by hand is easy to get wrong (other quote characters, encodings, numbers without quotes). Parameters solve the problem completely, so use them. Checking input (*"is this a valid email?"*) is still a good idea, but as an extra layer, not as the protection.

**"What about things that cannot be a parameter?"** Parameters hold **values**, not table or column names. If the user chooses a sort column, do not paste their text into \`ORDER BY\`. Compare it against a fixed list (\`if (!List.of("title", "shift_date").contains(sort)) throw …\`) and use only your own strings.

**"Does the ORM make me safe automatically?"** Mostly, yes, because it uses parameters for you. But a query string you build yourself with \`+\` is just as dangerous there.

One more layer: the database user your app logs in as should have only the rights it needs (for example, it cannot drop tables), so even a mistake does less damage.`,
      },
      {
        type: "quiz",
        id: "injection-quiz",
        title: "Safe or unsafe?",
        questions: [
          {
            q: "Is this safe?",
            code: 'String sql = "SELECT * FROM shifts WHERE id = " + idFromUrl;\nst.executeQuery(sql);',
            options: ["Safe: ids are numbers, there are no quotes", "Unsafe: idFromUrl could be `1 OR 1=1`, or worse"],
            answer: 1,
            explain: "Without quotes it is even easier to inject. The value came from the request, so use a parameter.",
          },
          {
            q: "Is this safe?",
            code: 'PreparedStatement ps = conn.prepareStatement(\n    "UPDATE shifts SET slots = ? WHERE id = ?");\nps.setInt(1, slots);\nps.setLong(2, id);',
            options: ["Safe", "Unsafe"],
            answer: 0,
            explain: "Both values travel as parameters; the SQL text is fixed.",
          },
          {
            q: "Is this safe?",
            code: 'PreparedStatement ps = conn.prepareStatement(\n    "SELECT * FROM volunteers WHERE name = \'" + name + "\'");',
            options: ["Safe: it is a PreparedStatement", "Unsafe: the input is still glued into the SQL text"],
            answer: 1,
            explain: "Using the PreparedStatement class is not enough; the protection comes from the ? placeholders.",
          },
          {
            q: "With the parameterized query, an attacker types `' OR '1'='1` as the email. What is returned?",
            options: ["Every volunteer", "Nothing: no volunteer has that exact text as their email", "An error that crashes the server"],
            answer: 1,
            explain: "The whole input is one value compared with email, and no email equals that string.",
          },
          {
            q: "The user picks how to sort the shift list (`?sort=title`). How do you put it in ORDER BY?",
            options: ["As a ? parameter", "Check it against a fixed list of allowed column names, then use your own string", "Concatenate it; sorting cannot do harm"],
            answer: 1,
            explain: "Parameters only work for values. Names must come from your own whitelist.",
          },
        ],
      },
    ],
  },
  {
    id: "orm",
    part: "p4",
    node: "db",
    title: "ORM: Spring Data JPA writes the SQL for you",
    summary: "Map Java classes to tables with annotations, get find/save/delete for free, and see the SQL that actually runs.",
    minutes: 25,
    sections: [
      {
        type: "markdown",
        md: `Writing JDBC by hand means a lot of repeated code: open a connection, write the SQL, copy each column into a field, close everything. And the same object appears twice in your head: as a Java class with fields, and as a table with columns.

An **ORM** (Object-Relational Mapper) connects the two. You describe once how a class maps to a table, and then you work with **objects**: the ORM writes and runs the SQL. In Java the standard is **JPA** (Jakarta Persistence); the most used implementation is **Hibernate**; **Spring Data JPA** sits on top and writes repository classes for you. This is how most modern Spring Boot apps talk to databases.

## Step 1: the entity, a class that maps to a table

\`\`\`java
@Entity                                   // this class is stored in a table
@Table(name = "shifts")                   // ... called "shifts" (default would be "shift")
public class Shift {

    @Id                                   // the primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY)   // the database picks the id
    private Long id;

    private String title;                 // column "title"
    private LocalDate shiftDate;          // column "shift_date"
    private String location;
    private int slots;

    protected Shift() {}                  // JPA needs a no-argument constructor

    public Shift(String title, LocalDate shiftDate, int slots) {
        this.title = title;
        this.shiftDate = shiftDate;
        this.slots = slots;
    }

    public Long getId() { return id; }
    public int getSlots() { return slots; }
    public void setSlots(int slots) { this.slots = slots; }
    // ... other getters
}
\`\`\`

Foreign keys become **references to objects**, which is the big win of an ORM:

\`\`\`java
@Entity
@Table(name = "signups")
public class Signup {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)    // many sign-ups → one shift, loaded only when used
    @JoinColumn(name = "shift_id")        // stored as the foreign key column shift_id
    private Shift shift;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "volunteer_id")
    private Volunteer volunteer;

    private int hours;
    // constructors, getters ...
}
\`\`\`

In Java you write \`signup.getShift().getTitle()\`; the ORM turns that into the right SQL with the \`shift_id\` column. \`LAZY\` means the shift is only loaded from the database when your code actually uses it (the default for \`@ManyToOne\` is to always load it, which usually wastes queries).

## Step 2: the repository, an interface Spring implements

\`\`\`java
public interface ShiftRepository extends JpaRepository<Shift, Long> {
    List<Shift> findByShiftDateAfterOrderByShiftDateAsc(LocalDate date);
}

public interface SignupRepository extends JpaRepository<Signup, Long> {
    List<Signup> findByShiftId(Long shiftId);
    long countByShiftId(Long shiftId);
    boolean existsByShiftIdAndVolunteerId(Long shiftId, Long volunteerId);
}
\`\`\`

There is no class implementing these interfaces in your code. Spring creates one when the app starts:

- \`JpaRepository\` gives you \`findAll()\`, \`findById(id)\`, \`save(obj)\`, \`deleteById(id)\`, \`count()\` and more, for free.
- Methods you **name** following a pattern (\`findBy…\`, \`countBy…\`, \`existsBy…\` + field names + \`And\`, \`After\`, \`OrderBy\` …) are turned into SQL from the name itself.

Pick a call below to see the SQL Hibernate sends for it.`,
      },
      { type: "widget", widget: "orm-viewer" },
      {
        type: "markdown",
        md: `## When the method name gets too long: @Query

For anything complicated, write the query yourself with \`@Query\`. It uses **JPQL**, which looks like SQL but talks about **classes and fields** instead of tables and columns:

\`\`\`java
@Query("select s from Shift s where s.location = :place and s.shiftDate >= :from order by s.shiftDate")
List<Shift> upcomingAt(@Param("place") String place, @Param("from") LocalDate from);
\`\`\`

\`:place\` and \`:from\` are **named parameters**: the same protection as the \`?\` of a PreparedStatement. Never build this string with \`+\`.

## See the SQL it runs

Add these lines to \`src/main/resources/application.properties\` while developing:

\`\`\`properties
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
\`\`\`

Every query then appears in the console. Look at it often: it is how you find out what the ORM really did, and it is why you learned SQL first.

## Things the ORM does not do for you

- **It does not design your tables.** A bad data model stays bad with an ORM.
- **It can be quietly slow.** The classic trap is the **N + 1 problem**: one query loads a list of sign-ups, and then reading each sign-up's shift may run one more query per shift (try *"Loop over sign-ups"* in the viewer). The fix is to fetch what you need in one query (a JOIN, for example \`@Query("select g from Signup g join fetch g.shift")\`). You only notice it if you read the SQL.
- **Creating tables for real.** For learning, \`spring.jpa.hibernate.ddl-auto=update\` lets Hibernate create tables from your entities. For a real app with real data, teams write the table changes as versioned scripts with a tool such as **Flyway**, so every change is reviewed and repeatable.

## SQL or ORM?

Both, for different jobs. Use the repository and its generated methods for everyday create/read/update/delete; write \`@Query\` (or plain SQL with \`JdbcTemplate\`) for reports and tricky questions; and read the logged SQL whenever something is slow or surprising.`,
      },
      {
        type: "quiz",
        id: "orm-quiz",
        title: "Check yourself",
        questions: [
          {
            q: "Which annotation tells JPA which field is the primary key?",
            options: ["@Entity", "@Id", "@Table"],
            answer: 1,
            explain: "@Entity marks the class, @Table names the table, @Id marks the key field.",
          },
          {
            q: "You call `shiftRepository.save(shift)` on a shift whose id is null. Which SQL statement runs?",
            options: ["UPDATE", "INSERT", "SELECT only"],
            answer: 1,
            explain: "No id yet means a new row: INSERT. The database then generates the id and Hibernate puts it in the object.",
          },
          {
            q: "Who writes the class that implements `SignupRepository`?",
            options: ["You", "Spring Data, when the app starts", "The database"],
            answer: 1,
            explain: "You only write the interface; Spring generates the implementation, including SQL for methods like countByShiftId.",
          },
          {
            q: "Your page loads 50 sign-ups and shows each one's shift title. The log shows 1 query, then many more `select … from shifts … where id=?`. What is this?",
            options: ["Normal, nothing to fix", "The N + 1 problem: fetch the shifts in the same query with a join", "SQL injection"],
            answer: 1,
            explain: "One query for the list plus one per related row. A join fetch loads them together.",
          },
          {
            q: "Is this safe? `@Query(\"select v from Volunteer v where v.name = '\" + name + \"'\")`",
            options: ["Safe, JPA protects you", "Not even possible as written, and building JPQL with + would be injectable; use :name with @Param"],
            answer: 1,
            explain: "Annotation values must be constants in Java, which is a hint. Anywhere you build a query string at runtime (for example with EntityManager.createQuery), concatenation is as dangerous as in JDBC.",
          },
        ],
      },
    ],
  },
  {
    id: "transactions-indexes",
    part: "p4",
    node: "db",
    title: "Transactions, constraints and indexes: correct and fast",
    summary: "Two volunteers grab the last slot at the same moment. Make several steps all-or-nothing, let the database refuse bad data, and keep queries fast as tables grow.",
    minutes: 20,
    sections: [
      {
        type: "markdown",
        md: `Your API now works for one user at a time. Real apps have many users at once, and data that must stay correct even when something fails halfway. The database has three tools for this.

## 1 · Transactions: all or nothing

The coordinator moves Amy from Saturday's shift to Sunday's. That is **two** SQL statements:

\`\`\`sql
DELETE FROM signups WHERE shift_id = 3 AND volunteer_id = 1;
INSERT INTO signups (shift_id, volunteer_id) VALUES (4, 1);
\`\`\`

What if the server crashes, or the INSERT fails, after the DELETE? Amy has lost her shift and gained nothing. A **transaction** groups statements so they either **all** happen or **none** do:

\`\`\`sql
BEGIN;
DELETE FROM signups WHERE shift_id = 3 AND volunteer_id = 1;
INSERT INTO signups (shift_id, volunteer_id) VALUES (4, 1);
COMMIT;      -- make both permanent. If anything fails before this: ROLLBACK, as if nothing happened
\`\`\`

Databases promise four properties for transactions, known as **ACID**:

| | Means | In the example |
|---|---|---|
| **A**tomic | all or nothing | never "deleted but not inserted" |
| **C**onsistent | rules (keys, constraints) hold before and after | no sign-up points at a missing shift |
| **I**solated | transactions running at the same time do not see each other's half-done work | another request never sees Amy on zero shifts |
| **D**urable | once committed, it survives a crash or power cut | |

In Spring you rarely write \`BEGIN\` yourself. Put **\`@Transactional\`** on a service method, and everything it does with the database becomes one transaction: committed when the method returns, rolled back if it throws.

\`\`\`java
@Transactional
public void move(Long volunteerId, Long fromShift, Long toShift) {
    signups.deleteByShiftIdAndVolunteerId(fromShift, volunteerId);
    signUp(toShift, volunteerId);      // throws 409 if the new shift is full → the delete is undone too
}
\`\`\`

## 2 · Race conditions: the last slot

Remember from the web-server chapter: Tomcat handles requests **at the same time**, on different threads. Imagine "Reading buddies" (shift 3, 2 slots) has one sign-up so far, so one slot is free. Ben and Dana press Sign up at the same moment:

\`\`\`text
time   request A (Ben)                     request B (Dana)
 1     count sign-ups for shift 3 → 1
 2                                         count sign-ups for shift 3 → 1
 3     1 < 2 slots, OK → INSERT Ben
 4                                         1 < 2 slots, OK → INSERT Dana
       → 3 people on a 2-slot shift
\`\`\`

Each request was correct on its own; together they broke the rule. This is a **race condition**: the result depends on the timing. It almost never happens while you test alone, which is exactly why it is dangerous.

Fixes, from simplest:

- **Lock the row while you decide.** Inside the transaction, read the shift with \`SELECT … FOR UPDATE\`: a second request that wants the same shift waits until the first commits, then counts again. In Spring Data: put \`@Lock(LockModeType.PESSIMISTIC_WRITE)\` on the repository method that loads the shift, and call it from a \`@Transactional\` service method.
- **Let the database refuse.** Some rules can be written into the table itself (next section). The database checks them itself for every write, even when two requests arrive at the same moment.

## 3 · Constraints: rules the database enforces

\`\`\`sql
CREATE TABLE signups (
  id           BIGINT PRIMARY KEY,
  shift_id     BIGINT NOT NULL REFERENCES shifts(id),       -- foreign key: the shift must exist
  volunteer_id BIGINT NOT NULL REFERENCES volunteers(id),
  hours        INT CHECK (hours >= 0),                      -- no negative hours
  UNIQUE (shift_id, volunteer_id)                           -- nobody signs up twice for one shift
);
\`\`\`

\`NOT NULL\`, \`UNIQUE\`, \`CHECK\` and foreign keys are your last line of defence. Even if your Java code has a bug or a race, the database refuses the bad row with an error, and your service turns that error into **409 Conflict**. The same goes for "each email can sign up only once": a \`UNIQUE\` constraint on \`volunteers.email\`.

## 4 · Indexes: finding rows fast

\`SELECT * FROM signups WHERE shift_id = 3\`: without help, the database reads **every row** of \`signups\` to find the matching ones. With 8 rows that is nothing; with 5 million it is slow. An **index** is like the index at the back of a book: a sorted list of \`shift_id\` values pointing at their rows, so the database jumps straight to them.

\`\`\`sql
CREATE INDEX idx_signups_shift ON signups (shift_id);
\`\`\`

- Primary keys and \`UNIQUE\` columns get an index automatically.
- Add one for columns you often search, join or sort by: foreign keys like \`shift_id\`, \`shift_date\`, \`email\`.
- Indexes are not free: every INSERT and UPDATE must update them too, and they take space. Do not index everything; index what your queries need.
- To see whether a query uses an index, ask the database for its plan: \`EXPLAIN SELECT …\` (PostgreSQL, MySQL).`,
      },
      {
        type: "quiz",
        id: "tx-quiz",
        title: "Check yourself",
        questions: [
          { q: "A checkout creates an order row, then charges the card, then marks the order paid. The charge fails. With the whole method in one transaction, what is left in the database?", options: ["An unpaid order", "Nothing from this request: the transaction rolled back", "A paid order"], answer: 1, explain: "Atomic: all or nothing. (For steps outside the database, like a payment service, you also need to record what happened; transactions only cover the database.)" },
          { q: "Why did the \"last slot\" bug never show up while you tested alone?", options: ["It only happens when two requests overlap in time", "Tests turn off threads", "Because the shift was empty"], answer: 0, explain: "A race condition needs two requests interleaving between the check and the insert." },
          { q: "Which constraint stops the same volunteer signing up twice for one shift, even when two requests arrive at once?", options: ["NOT NULL on volunteer_id", "UNIQUE (shift_id, volunteer_id)", "An index on hours"], answer: 1, explain: "The database checks UNIQUE for every insert, so the second one fails no matter how the timing goes." },
          { q: "Your shift-list page got slow after a year of data. The query filters by shift_date. What is the first thing to try?", options: ["A bigger server", "An index on shifts(shift_date), then check the plan with EXPLAIN", "Delete old shifts"], answer: 1, explain: "An index lets the database skip straight to the matching dates." },
          { q: "In Spring, how do you make a service method one transaction?", options: ["@Transactional", "@Entity", "@RestController"], answer: 0, explain: "It commits when the method returns and rolls back when it throws." },
        ],
      },
    ],
  },
];

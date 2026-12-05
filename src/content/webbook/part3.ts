import type { WebTopic } from "./types";

/** Part III · The back end: web servers, what an API is, REST, JSON, and building it with Spring Boot. */
export const PART3: WebTopic[] = [
  {
    id: "web-server",
    part: "p3",
    node: "webserver",
    adds: ["webserver"],
    removes: ["server"],
    title: "Web servers: the program that answers the door",
    summary: "A server program listens on a port, reads each HTTP request, hands it to the right code and writes the response. Build a tiny one in plain Java, then see what Tomcat does for you.",
    minutes: 15,
    sections: [
      {
        type: "markdown",
        md: `So far the server has been one box. Time to open it. Look at the map: the first thing inside is the **web server**.

A **web server** is a program that does four jobs, over and over:

1. **Listen** on a network **port** and accept connections.
2. **Read** the raw text of an HTTP request and pull out the method, path, headers and body.
3. **Route** it: decide which piece of code should handle \`GET /api/shifts\` and which handles \`POST /api/shifts/3/signups\`.
4. **Write** the response that code produced back as HTTP text, and move on to the next request.

## Ports: which program on the computer?

An IP address finds a **computer**. But one computer runs many programs that use the network, so each one listens on its own numbered **port** (0–65535). The address of a program is *IP address + port*, like a building address plus a flat number.

| Port | Usually used for |
|---|---|
| 80 | HTTP (the default, so browsers do not show it) |
| 443 | HTTPS (also a default) |
| 8080 | a very common choice while developing, and Spring Boot's default |
| 5432 | PostgreSQL databases |

So \`http://localhost:8080/api/shifts\` means: *this computer, the program on port 8080, the resource \`/api/shifts\`*.

## A web server in 15 lines of plain Java

Java comes with a small built-in HTTP server, so you can see all four jobs with nothing else installed:`,
      },
      {
        type: "markdown",
        md: `\`\`\`java
import com.sun.net.httpserver.HttpServer;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

public class TinyServer {
    public static void main(String[] args) throws Exception {
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0); // 1. listen on port 8080

        server.createContext("/hello", exchange -> {                         // 3. route: code for /hello
            String method = exchange.getRequestMethod();                       // 2. read the request
            byte[] body = ("Hello! You sent a " + method).getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "text/plain; charset=utf-8");
            exchange.sendResponseHeaders(200, body.length);                    // 4. status line + headers
            try (OutputStream out = exchange.getResponseBody()) {
                out.write(body);                                               // 4. body
            }
        });

        server.start();
        System.out.println("Open http://localhost:8080/hello");
    }
}
\`\`\`

Run it, open the address in your browser, and you have a working client and server. Notice how much you had to do by hand: set the status, the \`Content-Type\` header, count the bytes. Now imagine also reading JSON bodies, checking methods, handling 404s, running hundreds of users at once, and staying up for months. That is why nobody builds real apps this way.`,
      },
      {
        type: "markdown",
        md: `## Real web servers: Tomcat, and why Spring Boot hides it

Real Java back ends run inside a mature web server such as **Apache Tomcat** (Jetty and Undertow are alternatives). It does the four jobs above, and also:

- **many requests at once**: each request is handled on its own **thread** from a pool (Tomcat's default allows up to 200), so one slow request does not block everyone else;
- reading and limiting request sizes, keep-alive connections, timeouts, HTTPS, compression, and many protocol details you never want to write.

In older Java projects you installed Tomcat yourself and dropped your app into it. **Spring Boot** turns this around: Tomcat is a library **inside** your app. When you run your \`main\` method, Spring Boot starts an embedded Tomcat, and you will see a log line like:

\`\`\`text
Tomcat started on port 8080 (http) with context path '/'
\`\`\`

From then on, Tomcat does jobs 1, 2 and 4, and **Spring** does job 3: it looks at the method and path and calls *your* Java method for that route (the next chapters show how).

## Static files vs. dynamic answers

A web server can answer in two ways:

- **Static**: send a file exactly as it is on disk (\`index.html\`, \`style.css\`, \`logo.png\`). The same for every user.
- **Dynamic**: run code that builds the answer for this request (the shifts *today*, for *this* volunteer). This is what your API does.

Often a site uses a dedicated server or service for static files (for example the front end on Vercel or Netlify), and your Spring Boot app only answers dynamic \`/api/...\` requests. Big sites also put a **reverse proxy** such as Nginx in front, which receives every request first and forwards it to the right program. You do not need one for this project; just know the word.`,
      },
      {
        type: "quiz",
        id: "web-server-quiz",
        title: "Check yourself",
        questions: [
          {
            q: "What does the `8080` in `http://localhost:8080/api/shifts` select?",
            options: ["Which computer", "Which program on that computer (the one listening on port 8080)", "Which database table"],
            answer: 1,
            explain: "The host (localhost) picks the computer; the port picks the program on it; the path picks the resource.",
          },
          {
            q: "In TinyServer, which line decides that requests to `/hello` run that block of code?",
            options: ["HttpServer.create(...)", "server.createContext(\"/hello\", ...)", "sendResponseHeaders(200, ...)"],
            answer: 1,
            explain: "createContext is the routing step: path → code. In Spring Boot, annotations like @GetMapping do this job.",
          },
          {
            q: "Two volunteers press Sign up at the same moment. How does Tomcat cope?",
            options: ["It handles them one after the other and the second waits for the first to finish completely", "Each request runs on its own thread from a pool, at the same time", "It rejects the second one"],
            answer: 1,
            explain: "A thread pool lets many requests be processed in parallel. (This is also why shared data in your server code needs care.)",
          },
          {
            q: "In a Spring Boot app, where is Tomcat?",
            options: ["Installed separately on the server", "Inside your app, started by your main method", "In the browser"],
            answer: 1,
            explain: "Spring Boot embeds Tomcat, so your app is one runnable program (a .jar file).",
          },
          {
            q: "Which of these is a dynamic response?",
            options: ["logo.png", "The list of shifts that still have free slots right now", "style.css"],
            answer: 1,
            explain: "It is computed from current data for each request; the files are sent unchanged.",
          },
        ],
      },
    ],
  },
  {
    id: "what-is-an-api",
    part: "p3",
    node: "api",
    adds: ["api"],
    title: "What is an API?",
    summary: "An API is the list of things one program lets other programs ask it to do. You already know one: the public methods of ArrayList.",
    minutes: 10,
    sections: [
      {
        type: "markdown",
        md: `**API** stands for *Application Programming Interface*. It sounds abstract, but you have used APIs since your first Java program.

## You already know one

When you write \`list.add("Amy")\` or \`list.size()\`, you are using the **API of \`ArrayList\`**: the set of public methods it offers, what each one takes and what it returns. You do not know (or need to know) how \`ArrayList\` stores things inside; its fields are \`private\`. You only rely on the **promise** written in its documentation: *\`size()\` returns the number of elements*.

That is exactly what an API is:

- **a list of operations** a program offers to other programs,
- **what goes in and what comes out** of each,
- **a promise** that keeps working even if the inside changes.

It is the same idea as \`private\` fields and \`public\` methods in a class: the API is the public part; everything else is hidden on purpose, so it can change without breaking the callers.

## A web API: public methods over HTTP

A **web API** is the same thing, except the caller is on another computer and calls arrive as HTTP requests:

| Java class | Web API |
|---|---|
| \`shiftList.get(3)\` | \`GET /api/shifts/3\` |
| \`shiftList.add(newShift)\` | \`POST /api/shifts\` with the shift as JSON |
| a return value | a response body (JSON) and a status code |
| an exception | an error status (404, 409 …) with a message |
| the Javadoc | the API documentation |
| \`private\` fields | the database and the code inside the server: callers never touch them directly |

The last row matters most. **The front end never talks to the database.** It can only ask the API, and the API decides what is allowed. That is how the server protects the data, just as private fields let a class protect its own state.`,
      },
      {
        type: "markdown",
        md: `## Who calls your API?

One back end usually serves several clients through the same API:

- your **web front end** (the pages in the browser),
- maybe later a **phone app**,
- **other servers** (for example a reminder service that asks for tomorrow's shifts),
- **you**, while testing, with tools like \`curl\`, Postman or IntelliJ's HTTP client.

Because they all use the same API, you design it once, carefully, and write it down. In spec-driven development, that list of endpoints is part of the spec, so both you and Claude Code build against the same contract.

## Not every API is a web API, and not every web API is REST

- Java's standard library, a game engine, the operating system: all have APIs that are plain method calls, no network.
- Web APIs come in a few styles. **REST** (next chapter) is by far the most common for apps like yours. You may also hear of **GraphQL** (the client sends a query describing exactly the fields it wants) and **RPC** styles such as gRPC (calls look like method names: \`signUpForShift\`). They solve the same problem with different trade-offs.`,
      },
      {
        type: "quiz",
        id: "api-quiz",
        title: "Check yourself",
        questions: [
          {
            q: "Which of these is part of `ArrayList`'s API?",
            options: ["The private array it stores elements in", "The public method `size()` and what it promises to return", "How fast your computer is"],
            answer: 1,
            explain: "The API is the public operations and their promises, not the hidden implementation.",
          },
          {
            q: "Why should the front end ask the API instead of reading the database directly?",
            options: ["Databases cannot talk to browsers at all", "The API enforces the rules and protects the data, like a class protecting its private fields", "It is faster"],
            answer: 1,
            explain: "Anything in the browser can be changed by the user. The API is the one place that decides what is allowed.",
          },
          {
            q: "You rewrite how the server stores shifts, but every request and response stays the same. What happens to the front end?",
            options: ["It breaks", "Nothing: the API's promise did not change", "It must be rewritten too"],
            answer: 1,
            explain: "That is the point of an API: the inside can change as long as the contract stays the same.",
          },
          {
            q: "In the comparison table, a Java exception corresponds to…",
            options: ["A 2xx status", "An error status code (4xx / 5xx) with a message", "A new request"],
            answer: 1,
            explain: "Errors travel back as status codes, often with a JSON body explaining what went wrong.",
          },
        ],
      },
    ],
  },
  {
    id: "rest-api",
    part: "p3",
    node: "api",
    title: "Designing a RESTful API",
    summary: "Nouns in the path, verbs in the method. Design the endpoints for the volunteer app and check your choices.",
    minutes: 20,
    sections: [
      {
        type: "markdown",
        md: `The previous chapter showed what an API is. **REST** (*REpresentational State Transfer*) is the most widely used style for designing a web API so it is predictable:

- **Paths name things (resources), as plural nouns**: \`/api/shifts\`, \`/api/shifts/3\`, \`/api/shifts/3/signups\`.
- **The method says what to do with them**: GET reads, POST creates, PUT/PATCH change, DELETE removes.
- **Responses use status codes and JSON.**

Why bother? Compare an API someone invented on the fly: \`/getShifts\`, \`/createNewShift\`, \`/shiftDelete?id=3\`, \`/doSignup\`. Every new endpoint is a surprise you have to look up. With REST, once you know the resources, you can guess every request, and so can the next developer, and so can Claude Code when it reads your spec.

The Java bridge: a resource is like a class (\`Shift\`), the collection \`/api/shifts\` is like an \`ArrayList<Shift>\`, and the methods are the operations on it.`,
      },
      { type: "widget", widget: "rest-designer" },
      {
        type: "callout",
        tone: "info",
        md: "REST is a style, not a law. Real APIs bend it (e.g. `POST /api/login` is an action, not a resource). What matters is being consistent, so the API is guessable.",
      },
      {
        type: "markdown",
        md: `## More conventions you will need

**Query parameters filter, sort and page a collection.** The path still names the collection; the query adjusts what comes back:

\`\`\`text
GET /api/shifts?date=2026-12-06          shifts on one day
GET /api/shifts?location=Library&sort=shiftDate
GET /api/shifts?page=2&size=20            the second page of 20
\`\`\`

**Each operation has its usual status codes.** Write them in your spec, next to each endpoint:

| Request | Success | Common errors |
|---|---|---|
| \`GET /api/shifts\` | 200 + JSON array | |
| \`GET /api/shifts/{id}\` | 200 + JSON object | 404 |
| \`POST /api/shifts\` | **201** + \`Location\` + the new object | 400 (invalid body) |
| \`PUT\` / \`PATCH /api/shifts/{id}\` | 200 + the updated object | 400, 404 |
| \`DELETE /api/shifts/{id}\` | **204**, no body | 404 |
| \`POST /api/shifts/{id}/signups\` | 201 | 404 (no such shift), 409 (full, or already signed up) |

**Errors come back as JSON too**, so the front end can show a useful message:

\`\`\`json
{ "status": 409, "error": "Conflict", "message": "Shift 3 is full" }
\`\`\`

**Every request stands alone.** This is REST's *stateless* rule: the server does not keep a conversation going between requests, so each request carries everything needed (the id in the path, the data in the body, who you are in a cookie or token). That is what lets the server restart, or run as several copies, without users noticing.

**Plan for change with a version.** Some APIs put a version in the path (\`/api/v1/shifts\`), so a future incompatible version can live next to the old one. For a first project, just keep the API consistent.

## The volunteer app's API, ready for a spec

| Endpoint | Does |
|---|---|
| \`GET /api/shifts\` | list shifts (optionally \`?date=\`) |
| \`GET /api/shifts/{id}\` | one shift |
| \`POST /api/shifts\` | create a shift (coordinator) |
| \`PATCH /api/shifts/{id}\` | change some fields (coordinator) |
| \`DELETE /api/shifts/{id}\` | delete a shift (coordinator) |
| \`GET /api/shifts/{id}/signups\` | who signed up |
| \`POST /api/shifts/{id}/signups\` | sign up |
| \`DELETE /api/signups/{id}\` | cancel a sign-up |`,
      },
      {
        type: "quiz",
        id: "rest-more-quiz",
        title: "Check yourself",
        questions: [
          { q: "How should the API offer \"shifts at the library\"?", options: ["GET /api/libraryShifts", "GET /api/shifts?location=Library", "POST /api/shifts/search/library"], answer: 1, explain: "Same collection, filtered by a query parameter." },
          { q: "POST /api/shifts succeeded. What should the response contain?", options: ["200 and nothing else", "201, a Location header and the new shift as JSON", "204"], answer: 1, explain: "201 Created says something new exists; Location says where; the body saves the client a second request." },
          { q: "A volunteer cancels sign-up 12. Which request?", options: ["POST /api/signups/12/cancel", "DELETE /api/signups/12", "GET /api/cancelSignup?id=12"], answer: 1, explain: "Cancelling removes the sign-up resource: DELETE on its path." },
          { q: "Why does REST want every request to carry everything the server needs?", options: ["To make requests longer", "So any copy of the server can answer any request, even after a restart", "Because JSON requires it"], answer: 1, explain: "No hidden conversation state on the server means it is simpler to run and to scale." },
        ],
      },
    ],
  },
  {
    id: "json",
    part: "p3",
    node: "api",
    title: "JSON: objects as text",
    summary: "How a Java object's fields travel over the network, and the mistakes that break JSON.",
    minutes: 6,
    sections: [
      {
        type: "markdown",
        md: `A request or response can only carry **text**. JSON is the most common way to write an object's fields as text, and almost every language can read and write it.

It maps directly onto what you know from Java: an object's **fields** become \`"name": value\` pairs. Change the fields below and watch both sides.`,
      },
      { type: "widget", widget: "json-java" },
      {
        type: "quiz",
        id: "json-quiz",
        title: "Spot the problem",
        questions: [
          { q: "Which one is valid JSON?", options: ["{name: \"Amy\"}", "{\"name\": \"Amy\"}", "{'name': 'Amy'}"], answer: 1, explain: "JSON keys and strings need double quotes." },
          { q: "What is wrong here?", code: '{"name": "Amy", "hours": 12,}', options: ["Nothing", "The comma after the last field", "hours must be a string"], answer: 1, explain: "JSON does not allow a trailing comma." },
          { q: "A Java field `boolean active = true;` becomes…", options: ["\"active\": \"true\"", "\"active\": true", "\"active\": 1"], answer: 1, explain: "JSON has real booleans: true / false without quotes." },
        ],
      },
    ],
  },
  {
    id: "spring-boot-api",
    part: "p3",
    node: "api",
    title: "Building the API in Spring Boot",
    summary: "Controller, service, repository: how a request becomes a call to your Java method, and how each REST endpoint looks in code.",
    minutes: 25,
    sections: [
      {
        type: "markdown",
        md: `You have designed the endpoints. Now: what does the Java code behind them look like? This chapter uses **Spring Boot**, the most widely used Java framework for back ends. You will write ordinary classes; Spring connects them to HTTP.

## Getting a project

Go to **start.spring.io** (Spring Initializr), choose **Maven**, **Java**, and add these dependencies:

| Dependency | What it gives you |
|---|---|
| **Spring Web** | the embedded Tomcat and the annotations for routes (\`@GetMapping\` …) |
| **Spring Data JPA** | talking to the database through an ORM (Part IV) |
| **H2 Database** | a small in-memory database for development: no installation |
| **PostgreSQL Driver** | the real database once the app goes online |
| **Validation** | checking incoming data with annotations like \`@NotBlank\` |

Download, open the folder in IntelliJ IDEA, and run the class with \`main\`. You now have an empty web server on port 8080.

## Three layers, three jobs

A Spring Boot back end is usually split into three kinds of classes. Each request passes through them in order:`,
      },
      {
        type: "markdown",
        md: `\`\`\`text
HTTP request
   │
   ▼
Controller   — speaks HTTP: reads the path, the JSON body; chooses the status code
   │            (ShiftController)
   ▼
Service      — the rules of your app: "a shift cannot be over-full", "no double sign-ups"
   │            (ShiftService)
   ▼
Repository   — talks to the database: find, save, delete
                (ShiftRepository)
\`\`\`

You may also hear this called **MVC** (Model–View–Controller): the controller receives the request, the model is your data and rules, and the view is what is sent back (here, JSON instead of an HTML page).

Why not put everything in one class? For the same reason you split a big \`main\` into methods: each class has **one job**, so it is easier to read, test and change. The rules ("is the shift full?") do not care whether the request came over HTTP or from a test; the controller does not care how data is stored.

## The controller: routes → methods

\`\`\`java
@RestController                      // every method answers with data (JSON), not an HTML page
@RequestMapping("/api/shifts")       // all routes in this class start with /api/shifts
public class ShiftController {

    private final ShiftService shifts;

    public ShiftController(ShiftService shifts) {   // Spring passes the service in for you
        this.shifts = shifts;
    }

    @GetMapping                                     // GET /api/shifts
    public List<Shift> list() {
        return shifts.findAll();                     // the List becomes a JSON array
    }

    @GetMapping("/{id}")                            // GET /api/shifts/3
    public Shift one(@PathVariable Long id) {       // {id} in the path → the id parameter
        return shifts.get(id);                       // throws → 404 if missing (see the service)
    }

    @PostMapping                                    // POST /api/shifts
    public ResponseEntity<Shift> create(@Valid @RequestBody NewShift body) {  // JSON body → Java object
        Shift saved = shifts.create(body);
        return ResponseEntity
                .created(URI.create("/api/shifts/" + saved.getId()))        // 201 + Location header
                .body(saved);
    }

    @PatchMapping("/{id}")                          // PATCH /api/shifts/3
    public Shift changeSlots(@PathVariable Long id, @RequestBody SlotsChange body) {
        return shifts.changeSlots(id, body.slots());
    }

    @DeleteMapping("/{id}")                         // DELETE /api/shifts/3
    @ResponseStatus(HttpStatus.NO_CONTENT)          // 204
    public void delete(@PathVariable Long id) {
        shifts.delete(id);
    }
}
\`\`\`

Read it next to your REST design: each annotation is a **method + path**, each Java method is one endpoint. Spring does the rest:

- \`@PathVariable\` copies \`3\` out of \`/api/shifts/3\` into \`id\`.
- \`@RequestBody\` turns the JSON body into a Java object (the library is called **Jackson**), and the returned object back into JSON. This is the JSON chapter, done for you.
- If you return normally, the status is **200**. Use \`ResponseEntity\` or \`@ResponseStatus\` to choose another, like **201** or **204**.

The request bodies are small classes. A Java **record** is the shortest way to write one:

\`\`\`java
public record NewShift(@NotBlank String title, @NotNull LocalDate shiftDate, @Min(1) int slots) {}
public record SlotsChange(@Min(1) int slots) {}
\`\`\`

With \`@Valid\` in the controller, a body that breaks these rules (empty title, 0 slots) is rejected with **400 Bad Request** before your method even runs.`,
      },
      {
        type: "markdown",
        md: `## The service: your rules, and errors as status codes

\`\`\`java
@Service
public class ShiftService {

    private final ShiftRepository repo;
    private final SignupRepository signups;

    public ShiftService(ShiftRepository repo, SignupRepository signups) {
        this.repo = repo;
        this.signups = signups;
    }

    public List<Shift> findAll() {
        return repo.findAll();
    }

    public Shift get(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No shift " + id));
    }

    public Shift create(NewShift body) {
        return repo.save(new Shift(body.title(), body.shiftDate(), body.slots()));
    }

    public Shift changeSlots(Long id, int slots) {
        Shift shift = get(id);
        if (slots < signups.countByShiftId(id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "More volunteers already signed up");
        }
        shift.setSlots(slots);
        return repo.save(shift);
    }

    public void delete(Long id) {
        repo.delete(get(id));    // get() already answers 404 if it does not exist
    }
}
\`\`\`

\`ResponseStatusException\` is the bridge between Java exceptions and HTTP: throw it anywhere, and Spring answers with that status code. That is the "exception ↔ error status" row from the API chapter, made real.

The **repositories** are the shortest classes of all, because Spring writes them for you. It belongs to Part IV, so for now just notice the name:

\`\`\`java
public interface ShiftRepository extends JpaRepository<Shift, Long> {}

public interface SignupRepository extends JpaRepository<Signup, Long> {
    long countByShiftId(Long shiftId);   // Spring writes the SQL from the method name
}
\`\`\`

## Trying it without a front end

You do not need a web page to test an API. From a terminal:

\`\`\`text
curl http://localhost:8080/api/shifts
curl -X POST http://localhost:8080/api/shifts -H "Content-Type: application/json" -d "{\\"title\\":\\"Beach clean-up\\",\\"shiftDate\\":\\"2026-12-13\\",\\"slots\\":5}"
curl -i -X DELETE http://localhost:8080/api/shifts/1
\`\`\`

(\`-i\` prints the status line and headers too.) IntelliJ IDEA can also run requests from a \`.http\` file, and Postman does the same with buttons. Check every endpoint's status code against your design before building any page.`,
      },
      {
        type: "callout",
        tone: "info",
        md: "**Working with Claude.** Since you want to learn the back end yourself, ask Claude to *explain* and *review* rather than write: \"Here is my ShiftController. Which status codes does each endpoint return, and are they right?\" Write the code, then compare.",
      },
      {
        type: "quiz",
        id: "spring-quiz",
        title: "Read the code",
        questions: [
          {
            q: "Which method runs for `DELETE /api/shifts/7`, and what status does the client get if shift 7 exists?",
            options: ["delete(7) · 200", "delete(7) · 204", "one(7) · 200"],
            answer: 1,
            explain: "@DeleteMapping(\"/{id}\") under @RequestMapping(\"/api/shifts\"); @ResponseStatus(NO_CONTENT) makes it 204.",
          },
          {
            q: "`GET /api/shifts/99` and there is no shift 99. Where is the 404 decided?",
            options: ["In the controller's annotation", "In the service, by throwing ResponseStatusException(NOT_FOUND)", "Tomcat answers 404 automatically"],
            answer: 1,
            explain: "The route exists, so Tomcat and Spring call one(99). The service finds nothing and throws, which Spring turns into 404.",
          },
          {
            q: "A client sends `{\"title\": \"\", \"shiftDate\": \"2026-12-13\", \"slots\": 5}` to POST /api/shifts. What happens?",
            options: ["201, a shift with an empty title", "400 Bad Request: @NotBlank fails before create() runs", "500 Internal Server Error"],
            answer: 1,
            explain: "@Valid checks the record's annotations first and answers 400 if any rule fails.",
          },
          {
            q: "Where does the rule \"you cannot reduce slots below the number already signed up\" belong?",
            options: ["Controller", "Service", "Repository"],
            answer: 1,
            explain: "It is a rule of the app, not about HTTP or storage, so it lives in the service.",
          },
          {
            q: "What turns the `List<Shift>` returned by list() into the JSON array the browser receives?",
            options: ["You must build the JSON string yourself", "Spring, using the Jackson library, because the class is a @RestController", "The database"],
            answer: 1,
            explain: "@RestController means: write each return value into the response body, converted to JSON.",
          },
        ],
      },
    ],
  },
];

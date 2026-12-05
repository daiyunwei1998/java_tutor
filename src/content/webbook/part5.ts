import type { WebTopic } from "./types";

/** Part V · Users and going live: login, Git, hosting, and the whole map. */
export const PART5: WebTopic[] = [
  {
    id: "auth",
    part: "p5",
    node: "auth",
    adds: ["auth"],
    title: "Login and sessions: how the server remembers you",
    summary: "HTTP forgets everything between requests. A session cookie is how a server knows the next request is still you.",
    minutes: 15,
    sections: [
      {
        type: "markdown",
        md: `HTTP is **stateless**: each request arrives on its own, and the server does not automatically know that two requests came from the same person. So how does a site stay logged in?

1. You log in once: \`POST /api/login\` with your username and password.
2. The server checks them, creates a **session** (a random id it remembers), and sends it back in a \`Set-Cookie\` header.
3. From then on the browser **automatically attaches the cookie** to every request to that site.
4. The server looks the id up to know who is asking. No cookie, or an unknown one → **401**.

Try it below: request \`/api/me\` before and after logging in, and watch the Cookie header appear.`,
      },
      { type: "widget", widget: "auth-demo" },
      {
        type: "callout",
        tone: "warn",
        md: "Never store passwords as plain text, and never write your own password system for a real app with real people's data. Use a well-tested library or service, and HTTPS everywhere. The demo's password is `volunteer`.",
      },
      {
        type: "markdown",
        md: `## Storing passwords: hash them, never keep them

If the database leaks (it happens to big companies too), plain-text passwords would let attackers log in as everyone, on this site and on every other site where people reused the password. So a server **never stores passwords**. It stores a **hash**: the output of a one-way function that is easy to compute and practically impossible to reverse.

- At sign-up: store \`hash(password)\`.
- At login: compute \`hash(what the user typed)\` and compare it with the stored hash.

Use a function made for passwords, which is deliberately slow and adds a random **salt** to each one, such as **BCrypt**. In Spring this is one line:

\`\`\`java
PasswordEncoder encoder = new BCryptPasswordEncoder();
String stored = encoder.encode("volunteer");            // e.g. $2a$10$Xp...  (different every time)
boolean ok = encoder.matches("volunteer", stored);      // true
\`\`\`

Never use a fast general-purpose hash such as MD5 or SHA-256 alone for passwords: attackers can try billions of guesses per second against those.

## Sessions or tokens?

| | Session cookie (this chapter's demo) | Token (e.g. JWT) |
|---|---|---|
| What the client holds | a random id | a signed piece of data saying who you are |
| Where "who is logged in" is kept | on the server | inside the token itself |
| Sent how | the browser attaches the cookie automatically | the front-end code adds an \`Authorization: Bearer …\` header |
| Typical for | websites | phone apps, APIs used by other servers |

For a web app with one back end, a session cookie is the simpler and safer default.

## In Spring Boot

**Spring Security** is the standard library for login, password hashing, sessions and "who may call which endpoint". It is powerful but large; add it once the rest of the API works, and follow its official guides rather than inventing your own checks. For a first version of the project, you may not need logins at all if the app stores no personal data.

## Logged in is not the same as allowed

Authentication answers *who are you?* (no → **401**). **Authorization** answers *are you allowed to do this?* (no → **403**). A volunteer is logged in, but only a coordinator may delete a shift, and every endpoint must check this **on the server**, because the front end can be bypassed.`,
      },
      {
        type: "quiz",
        id: "auth-quiz",
        title: "Check yourself",
        questions: [
          { q: "After logging in, who adds the Cookie header to each request?", options: ["Your JavaScript code, every time", "The browser, automatically", "The server"], answer: 1, explain: "Once a cookie is set for a site, the browser sends it with every request to that site." },
          { q: "Why is the cookie marked HttpOnly?", options: ["So JavaScript on the page cannot read it, which protects it from injected scripts", "So it is faster", "So it works without internet"], answer: 0, explain: "HttpOnly cookies are sent with requests but are invisible to page scripts." },
          { q: "What does the server store for each user's password?", options: ["The password, encrypted with a key", "A slow, salted hash such as BCrypt", "Nothing; the browser keeps it"], answer: 1, explain: "A hash cannot be turned back into the password; at login the server hashes the attempt and compares." },
          { q: "A logged-in volunteer calls DELETE /api/shifts/3, which only coordinators may do. Which status?", options: ["401", "403", "404"], answer: 1, explain: "The server knows who they are (authenticated) but they are not allowed (not authorized): 403." },
        ],
      },
    ],
  },
  {
    id: "git",
    part: "p5",
    node: "hosting",
    title: "Git: your undo button and your way to the server",
    summary: "Save working versions, go back when a change breaks things, and push to GitHub, which is also how your app gets deployed.",
    minutes: 12,
    sections: [
      {
        type: "markdown",
        md: `Before putting the app online, one tool you will use every day: **Git**. It records **snapshots** of your project, called **commits**, so you can always see what changed and go back.

Why it matters even more with an AI coding assistant: Claude Code can change ten files in one go. If the result is wrong, you want to be one command away from the last version that worked, not trying to remember what the files looked like.

## The everyday loop

\`\`\`text
git status                          what changed since the last commit?
git diff                            show the exact lines that changed
git add .                           choose the changes to save (here: all of them)
git commit -m "Add shift list API"  save a snapshot with a message
git push                            copy your commits to GitHub
\`\`\`

A good habit: **commit every time something works**, with a message that says what it does ("Add POST /api/shifts with validation"), not how you felt ("fix stuff").

## Going back

| Situation | Command |
|---|---|
| I changed a file and want the last committed version back | \`git restore src/.../ShiftService.java\` |
| I want to throw away **all** uncommitted changes | \`git restore .\` (careful: they are gone) |
| What happened before? | \`git log --oneline\` |
| A commit I already pushed was a mistake | \`git revert <commit-id>\`: a new commit that undoes it, without rewriting history |

## Working with Claude Code

1. **Commit before** asking for a big change, so you have a safe point.
2. Ask for the change.
3. Read \`git diff\`: what did it actually change? Does it match what you asked?
4. Run the app and your requests. If it works, commit. If not, explain the problem or \`git restore .\` and try a smaller request.

## Never commit secrets

Database passwords and API keys must not go into Git: GitHub repositories get copied and shared, and history keeps everything forever. Put secrets in environment variables (next chapter), and list local secret files in **\`.gitignore\`** so Git ignores them:

\`\`\`text
# .gitignore
.env
target/
.idea/
\`\`\``,
      },
      {
        type: "quiz",
        id: "git-quiz",
        title: "Check yourself",
        questions: [
          {
            q: "Claude Code just changed eight files and the app no longer starts. You committed right before asking. What is the fastest way back?",
            options: ["Undo each file by hand", "`git restore .`", "`git push`"],
            answer: 1,
            explain: "It brings every file back to the last commit. That is why you commit before a big change.",
          },
          {
            q: "Which command shows exactly which lines changed before you commit?",
            options: ["git log", "git diff", "git add"],
            answer: 1,
            explain: "Read the diff every time; it is your review of the agent's work.",
          },
          {
            q: "Your database password is in `application.properties` and you are about to push. What should you do?",
            options: ["Push; the repo is private", "Move the password into an environment variable and keep it out of Git", "Rename the file"],
            answer: 1,
            explain: "Secrets in Git history are hard to remove and easy to leak.",
          },
        ],
      },
    ],
  },
  {
    id: "deploy",
    part: "p5",
    node: "hosting",
    adds: ["hosting"],
    title: "Hosting and deployment: from your laptop to a real URL",
    summary: "Package the Spring Boot app, run it on a host, connect a hosted database with environment variables, and serve the front end.",
    minutes: 20,
    sections: [
      {
        type: "markdown",
        md: `On your laptop, the whole app runs and \`http://localhost:8080\` works, but only for you: \`localhost\` means "this computer". To let volunteers use it, every part must run on computers that are **always on** and **reachable from the internet**. That is **hosting**: the bottom row of the map.

## What runs where

\`\`\`text
 Front end (HTML/CSS/JS files) ──► a static host          e.g. Vercel, Netlify, Render static site
 Back end (your Spring Boot jar) ─► an app host            e.g. Render, Railway, Fly.io, Google Cloud Run
 Database (PostgreSQL) ──────────► a database service      e.g. Supabase, Neon, the app host's own Postgres
\`\`\`

Why three places? They change at different speeds and need different care. The front end is just files. The back end is replaced on every deploy. The **data must survive every deploy and restart**, so it lives in a separate service built to keep it safe.

## Step 1 · Package the back end

Spring Boot builds your whole app, Tomcat included, into one file:

\`\`\`text
./mvnw package                 (Windows: mvnw.cmd package)
java -jar target/volunteer-0.0.1-SNAPSHOT.jar
\`\`\`

Anything that can run \`java -jar\` can run your app. Many hosts run apps as **Docker containers**: a recipe (a \`Dockerfile\`) that says how to build and start the app, so it runs the same everywhere:

\`\`\`dockerfile
# Stage 1: build the jar with a full JDK
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app
COPY . .
RUN ./mvnw -DskipTests package

# Stage 2: run it on a smaller Java runtime
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
CMD ["java", "-jar", "app.jar"]
\`\`\`

## Step 2 · Settings come from environment variables

Locally, the app uses H2 or your own database. Online it must use the hosted database, whose address and password are **secrets**. They must not be in your code or in Git. Instead, the host stores them as **environment variables**, and Spring Boot reads them automatically (\`SPRING_DATASOURCE_URL\` fills \`spring.datasource.url\`, and so on):

\`\`\`properties
# application.properties: no secrets, only references with local defaults
server.port=\${PORT:8080}
spring.datasource.url=\${SPRING_DATASOURCE_URL:jdbc:h2:mem:volunteer}
\`\`\`

\`\${PORT:8080}\` means "use the PORT variable if the host sets one, otherwise 8080". Many hosts tell your app which port to listen on this way.

On the host's settings page you then add \`SPRING_DATASOURCE_URL\` (for PostgreSQL it looks like \`jdbc:postgresql://host:5432/postgres\`), \`SPRING_DATASOURCE_USERNAME\` and \`SPRING_DATASOURCE_PASSWORD\`, copied from the database service.

## Step 3 · Deploy on every push

Connect the host to your GitHub repository. From then on:

1. you \`git push\`;
2. the host notices, **builds** the app (runs the Dockerfile or Maven), and shows a **build log**;
3. if the build succeeds, it starts the new version and switches traffic to it. If it fails, the old version keeps running, and the build log says why.

This is also how this website works: pushing to GitHub makes Vercel build and publish it.

## Step 4 · The front end calls the API: CORS

If the pages are served from \`https://volunteer-app.vercel.app\` and the API from \`https://volunteer-api.onrender.com\`, they are different **origins**. Browsers block a page from reading responses from another origin unless the API says it is allowed. That rule is **CORS**, and the error appears in the browser Console. In Spring Boot you allow your own front end, and only it:

\`\`\`java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("https://volunteer-app.vercel.app")
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE");
    }
}
\`\`\``,
      },
      {
        type: "callout",
        tone: "info",
        md: "**Free tiers (checked December 2026, they change often).** Render can run a Spring Boot app from a Dockerfile on a free web service; it goes to sleep after 15 minutes without requests and takes up to about a minute to wake, and its disk is wiped on restart, so keep data in the database service. Supabase's free PostgreSQL pauses a project after a week without activity. Railway's free plan gives a small monthly credit with sleeping services, and its $5/month Hobby plan keeps services always on. Check each host's pricing page before you choose, and open the app a minute before any demo.",
      },
      {
        type: "quiz",
        id: "deploy-quiz",
        title: "Check yourself",
        questions: [
          { q: "Where should the database password live?", options: ["In application.properties, committed to Git", "In an environment variable on the host", "In the front end"], answer: 1, explain: "Code is shared (GitHub) and the front end is public; secrets go in environment variables." },
          { q: "Your app saved uploaded files to its own disk on a free host. After a restart, they are gone. Why?", options: ["A bug in Java", "The host's disk is temporary; lasting data belongs in the database (or a storage service)", "DNS changed"], answer: 1, explain: "App hosts can restart or replace your app at any time. Only the database service is built to keep data." },
          { q: "The page loads, but every API call fails and the Console says it was blocked by CORS policy. What do you fix?", options: ["The database", "The API's CORS settings: allow the front end's origin", "The DNS"], answer: 1, explain: "The browser blocked reading the cross-origin response because the API did not allow the page's origin." },
          { q: "You pushed, and the live site still shows the old version. Where do you look first?", options: ["The host's build log", "The database", "DevTools Console"], answer: 0, explain: "If the build failed, the old version keeps running; the build log says why." },
          { q: "What does `server.port=${PORT:8080}` do?", options: ["Always uses port 8080", "Uses the PORT environment variable if set, otherwise 8080", "Opens two ports"], answer: 1, explain: "The host can choose the port, and your laptop still uses 8080." },
        ],
      },
    ],
  },
  {
    id: "whole-picture",
    part: "p5",
    node: "browser",
    title: "The whole picture: one request through every part",
    summary: "The complete map, a click followed from start to finish, and how to find a bug by asking which part it lives in.",
    minutes: 15,
    sections: [
      {
        type: "markdown",
        md: `Chapter 1 had two boxes. Here is everything you have added since. Press **▶ Follow one request** to watch a volunteer's click travel through every part, then click any part to jump back to its chapters.`,
      },
      { type: "widget", widget: "full-map" },
      {
        type: "markdown",
        md: `## Debugging: which part is broken?

When something "doesn't work", do not guess. Follow the request along the map and find the **first** part where it goes wrong. Each part has its own place to look:

| Part | Where to look | What it tells you |
|---|---|---|
| Browser | DevTools → **Console** | JavaScript errors in the front end |
| HTTP | DevTools → **Network** | Was a request sent at all? Which method, path, body? Which status came back? |
| Web server / your code | the **server's log** (IntelliJ's Run window, or the host's log page) | the exception and its stack trace, with the line number |
| Database | the logged **SQL** (\`spring.jpa.show-sql=true\`), or run the query yourself | Did the right query run with the right values? |
| Hosting | the host's **deploy log** | Did the build fail? Is an environment variable missing? |

The status code tells you which way to go: **4xx** → look at what the client sent; **5xx** → look at the server log. And when you ask Claude for help, paste the **exact** error message, the request and the status, not "it doesn't work".`,
      },
      {
        type: "quiz",
        id: "whole-picture-quiz",
        title: "Find the broken part",
        questions: [
          {
            q: "You press Sign up and nothing happens. The Network tab shows **no request** at all.",
            options: ["The database is down", "The problem is in the browser: the front-end code never sent the request; check the Console", "The server returned 500"],
            answer: 1,
            explain: "If no request left the browser, the server never had a chance. Start at the front end.",
          },
          {
            q: "The request shows **500**. Where do you look next?",
            options: ["The Network tab's Payload", "The server's log, for the exception and stack trace", "DNS"],
            answer: 1,
            explain: "5xx means the server failed; the log says where and why.",
          },
          {
            q: "The request shows **400**, and the response says `slots: must be greater than or equal to 1`.",
            options: ["A server bug", "The client sent invalid data; check the request body", "The database rejected it"],
            answer: 1,
            explain: "4xx: fix what was sent. The @Min(1) validation did its job.",
          },
          {
            q: "Everything works on your laptop. Online, every request answers 500 and the log says it cannot connect to the database.",
            options: ["The SQL is wrong", "The database settings (environment variables) on the host are missing or wrong", "The browser is outdated"],
            answer: 1,
            explain: "Locally the app used H2 or your local settings; online it needs SPRING_DATASOURCE_URL and friends set on the host.",
          },
          {
            q: "The shift list shows a shift with 3 sign-ups as \"1 free slot\" when it has 3 slots. The API's JSON is correct.",
            options: ["The database is wrong", "The front end computes or shows the value wrongly", "The web server"],
            answer: 1,
            explain: "If the API's response is right, the data and the back end are fine; the bug is in what the page does with it.",
          },
        ],
      },
      {
        type: "markdown",
        md: `## What you can now explain

- A **client** asks, a **server** answers, in **HTTP** messages with methods, paths, headers, bodies and status codes.
- **DNS** turns a name into an address; a **port** picks the program.
- The **web server** (Tomcat) reads requests and hands them to **your API**, designed with **REST** and speaking **JSON**, built in **Spring Boot** as controller → service → repository.
- The **database** stores shared data in tables designed with a **data model**; you can query it in **SQL**, call it safely from Java with **parameters**, and let an **ORM** write the everyday SQL.
- **Sessions** let the server know who is asking; **Git** keeps your work safe; **hosting** puts it all online.

That is the whole map. Your project's spec decides which parts you actually need, and now you can read every line of what you, or Claude, build for it. The last chapter is a short tour of what bigger back ends add on top.`,
      },
    ],
  },
  {
    id: "beyond",
    part: "p5",
    node: "hosting",
    title: "Beyond the map: what bigger back ends add",
    summary: "HTTPS certificates, caching, rate limiting, queues, many servers behind a load balancer, CDNs, tests and CI/CD: the words you will meet next, and the problem each one solves.",
    minutes: 15,
    sections: [
      {
        type: "markdown",
        md: `The map you built is enough for a real project. Bigger apps add more parts to it, and a back-end course or internship will name them quickly. Here is each one as **the problem it solves**, with the volunteer app as the example. You do not need any of them for a first version.

## HTTPS and certificates
**Problem:** how does the browser know it is really talking to \`volunteer.example.org\`, and keep the conversation secret?
The server holds a **certificate** signed by a trusted authority, proving it owns the domain. Behind it is **public-key cryptography**: anyone can encrypt with the public key, only the owner of the private key can decrypt. Hosts like Render and Vercel set this up for you; on your own server, the free **Let's Encrypt** does it.

## Caching
**Problem:** the same question is asked thousands of times (the shift list), and the answer rarely changes.
Keep a copy of the answer in **memory** and serve it without asking the database; clear it when the data changes. Caches live in many places: the browser, a CDN, the server's memory, or a shared in-memory store such as **Redis**. The hard part is not storing; it is knowing when the copy is out of date.

## Rate limiting
**Problem:** a script sends 10,000 sign-up requests a second, crashing the server or filling the database.
Count requests per user or per IP address, and answer **429 Too Many Requests** above a limit (say 10 per second).

## Message queues and background jobs
**Problem:** some work takes too long to do while the user waits: sending 300 reminder emails, building a report.
The API puts a **job** on a **queue** and answers immediately ("we'll email you"). A separate **worker** program takes jobs off the queue and does them. If the worker crashes, the jobs wait in the queue instead of being lost.

## Many servers: stateless apps and load balancers
**Problem:** one server cannot handle all the users, or it goes down and takes the app with it.
Run **several copies** of your app behind a **load balancer** that spreads requests between them. This only works if the app is **stateless**: no user data kept in one copy's memory or disk. Sessions go in the database or Redis, and uploaded files go in shared **object storage** (such as Amazon S3), so any copy can answer any request. (This is REST's statelessness rule paying off.)

## CDN (Content Delivery Network)
**Problem:** a user in Europe waits for every image to come from a server in Taiwan.
A CDN keeps copies of static files on servers around the world and serves each user from the nearest one. Static hosts like Vercel and Netlify include one.

## Tests and CI/CD
**Problem:** a change to sign-ups quietly breaks cancellations, and nobody notices until a volunteer complains.
**Unit tests** check one class (for example the service's rules) with JUnit; **integration tests** send real requests to the API. **CI** (continuous integration) runs all tests on every push, for example with GitHub Actions; **CD** (continuous delivery) deploys automatically when they pass, which is the deploy-on-push flow from the hosting chapter plus a safety check.

## NoSQL databases
**Problem:** some data does not fit neatly into tables, or must spread across many machines.
Document stores (MongoDB), key-value stores (Redis) and others trade some of SQL's guarantees (joins, transactions) for flexibility or scale. For an app like this one, a relational database is the right default.`,
      },
      {
        type: "quiz",
        id: "beyond-quiz",
        title: "Which tool fits?",
        questions: [
          { q: "Every visitor loads the same shift list, which changes a few times a day. The database is busy.", options: ["Rate limiting", "Caching", "A message queue"], answer: 1, explain: "Serve a stored copy; clear it when a shift changes." },
          { q: "\"Send reminders\" takes two minutes and the coordinator's request times out.", options: ["A message queue with a background worker", "A CDN", "An index"], answer: 0, explain: "Answer at once, do the slow work in the background." },
          { q: "You run three copies of the app. Users get logged out at random. Why?", options: ["The load balancer is broken", "Sessions are kept in one copy's memory; the app is not stateless", "HTTPS is missing"], answer: 1, explain: "Keep sessions in a shared store (or use tokens) so any copy can answer." },
          { q: "Someone's script hammers POST /api/shifts/3/signups.", options: ["Rate limiting (429)", "A CDN", "A transaction"], answer: 0, explain: "Limit requests per user or IP." },
        ],
      },
    ],
  },
];

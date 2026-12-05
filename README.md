# Java Dev Sprints

A project-based Java / AP CSA learning platform. Work is organized in **sprints** (for example, this week = 2D Arrays).
Each sprint has its own mini project and story (Sprint 1: the Mini Photoshop at PixelForge Studio). Students are
**Junior Developers**: they move a sprint forward by picking up tickets, passing the tests and merging the PR.

- **Java compiles and runs in the student's browser** (CheerpJ + Eclipse ecj). Student code never runs on the server.
- **AI mentor** (OpenAI): a site-wide "Ask a Senior Dev" chat, plus an "AI Debug" button on every exercise.
- **Knowledge Space** per sprint (`/sprints/<id>/knowledge`): supplementary, deeper material that extends the
  Runestone CSJava book instead of repeating it. Each topic is a short single-page tutorial with an interactive
  code ↔ memory trace (stack frames, heap objects, reference arrows).
- **Web Map** (`/web-map`): a 24-chapter book on how a web app works, in five parts (the big picture, the front end,
  the back end, data, users and going live). Every chapter opens with the architecture map as it stands so far: chapter 1
  shows only a client and a server, each chapter adds the part it explains (HTTP, DNS, web server, API, database,
  login, hosting), and the last chapter shows the full interactive map with an animated "follow one request" walkthrough.
  Covers client/server, HTTP messages, methods and status codes, DevTools, URLs and DNS, HTML forms, web servers (Tomcat),
  what an API is, REST, JSON, a Spring Boot API (controller → service → repository), data modelling, SQL with a real
  SQLite database in the browser (sql.js, `public/sqljs/`) and checkable exercises, JDBC and SQL injection vs
  PreparedStatement (live demo), transactions/constraints/indexes, ORM with Spring Data JPA (Java call → SQL viewer, N + 1), sessions and password hashing,
  Git, deployment, debugging by layer, and a closing tour of caching, rate limiting, queues, scaling, CDN and CI/CD. Chapters: `src/content/webbook/` (assembled in `src/content/webmap.ts`);
  pretend REST server: `src/lib/webmap/mockServer.ts`. The DevTools chapter's network lab sends real requests to
  `/api/lab/*` (`api/_core/lab.py`), stateless, with a random `X-Lab-Code` header students find in the real Network tab.
- **Accounts**: `stu` and `test` by default (password = username; it only tells accounts apart). Progress is stored
  in the database, so it follows the student to another computer. To add accounts, set
  `SEED_ACCOUNTS=stu,test,newname` in Vercel and redeploy; they are created automatically (password = username).
- **Teacher admin** at `/admin` (no link on the site; type the URL): AI usage, progress per account,
  "Reset test" and "Sync stu → test".
- **Live teacher sessions**: while a student has a ticket open, the teacher can join from `/admin` → Live sessions.
  Both see each other's pointer, the teacher's drag-highlights appear as a highlighter on the student's screen, pane
  scrolling and tabs stay in sync, and the teacher can edit the student's code and press Run / Run tests / AI Debug
  (which run on the student's computer). The student sees a "Your teacher is connected" banner. Realtime goes through
  [Ably](https://ably.com) (free tier) because Vercel functions cannot keep WebSockets open; set `ABLY_API_KEY`.
  Locally without a key, two tabs of the same browser are linked instead (one student tab, one `/admin` tab).
- Spec review and recommendations: [docs/spec-review.md](docs/spec-review.md)
- Tests: `node --experimental-strip-types tools/verify-content.mjs` and `tools/verify-debugger.mjs` (both need a JDK) and `python tools/test_api.py`

## Deployment (Vercel)
- One Vercel project serves both the Next.js frontend and FastAPI (`api/index.py` is a Vercel Python function;
  `vercel.json` routes `/api/*` to it).
- Database: Postgres (Neon) from the Vercel Marketplace. Connecting it sets `DATABASE_URL`; the backend creates
  its tables on first start.
- Environment variables on the Vercel project: `OPENAI_API_KEY` and `ADMIN_PASSWORD` (required), `ABLY_API_KEY`
  (live teacher sessions; create a free Ably app and copy its root API key). Optional ones are
  listed in `.env.example`.
- Pushing to `main` deploys automatically.

## Local development
Requires Node.js 20+ and Python 3.10+. Put a `.env` in the project root (see `.env.example`; it is ignored by git):

```
OPENAI_API_KEY=sk-...
ADMIN_PASSWORD=choose-a-password
# Optional: without DATABASE_URL a local SQLite file is used (.data/usage.db)
```

On Windows, double-click `start-dev.bat`, or run it by hand:
```
py -m venv .venv
.venv\Scripts\python -m pip install -r requirements-dev.txt
.venv\Scripts\python -m uvicorn api.index:app --port 8000
npm install
npm run dev
```
Open http://localhost:3000 (teacher admin: http://localhost:3000/admin). The API key is read only by the backend
and is never sent to the browser.

## Architecture
```
src/content/             Course content (plain data): sprints, mini-project stories, tickets, starter code, tests, hints, knowledge topics
src/components/          Workspace (two columns: instructions/visualization | code; tabs on phones), editor, AI chat
src/components/viz/      Visualization components (registered by type; content refers to type + config only)
src/components/knowledge/ Knowledge Space page and the code ↔ memory TraceViewer
src/lib/trace.ts         Generic trace builder (frames, heap arrays/objects, references), reusable for future data structures
src/lib/java-runner.ts   Browser-side Java execution API
src/lib/progress.ts      Student progress: stored on the backend per account; localStorage is only a cache
public/java-runner.html  Runs CheerpJ in a hidden iframe; rebuilds the iframe on timeout (infinite-loop guard)
public/java/             ecj.jar (Eclipse Java compiler), tutor-runtime.jar (compile/run/test bridge)
api/index.py             FastAPI: AI, login, progress sync, admin (usage / accounts), /api/health
api/_core/               Settings, AI usage log, accounts/progress (Postgres or SQLite), AI mentor prompts
runtime-java/            Source of tutor-runtime.jar (Bridge, Check assertions, Img image I/O, Instrument + T for the debugger)
tools/                   Content verification, API smoke test, reference solutions
```

## Adding a sprint
1. Copy `src/content/sprints/s01-2d-arrays/` to a new folder (for example `s02-recursion/`).
2. In `sprint.ts`, change `id`, `number`, `topic`, `unit` and `project` (this sprint's mini-project story), and set `status: "current"`.
3. Add it to `sprints` in `src/content/registry.ts` and set the previous sprint to `status: "done"`.
4. Write the tickets in `tickets.ts` (see the next section) and, optionally, Knowledge Space topics in `knowledge.ts`.

The site name is `SITE_NAME` in `src/content/registry.ts`.

## Adding a ticket
Add a `Ticket` object to the sprint's `tickets.ts` (instructions, prediction questions, starter code, read-only test
file, hints). Every `static void testXxx()` method in the test class is one test; assert with `tutor.Check`.
Put the reference solution in `tools/solutions/` and run `node --experimental-strip-types tools/verify-content.mjs`.

## Adding a Knowledge Space topic
Topics live in the sprint's `knowledge.ts`. A topic is a list of sections: `markdown`, `callout`, `trace` or
`traversal-lab`. A trace is built with `Tracer` from `src/lib/trace.ts`: mutate the model the way the program would
(`set`, `newArray`, `newObject`, `setItem`, `setField`, `call`, `ret`, `collect`) and call `step(line, note)` after
each line. Add `ask` to a step to make the student predict before the result is shown.

## AI error handling
| Situation | What the student sees |
|-----------|-----------------------|
| OpenAI quota used up (429 / insufficient_quota, including the monthly hard limit) | "The AI mentor has used up this month's quota. Please contact your teacher." |
| Too many requests (429 rate limit) | "Please wait 30 seconds and try again. If this keeps happening, contact your teacher." |
| Per-student daily limit reached | "You have used all of today's AI questions." |
| No API key / invalid key | "The AI mentor is not set up yet. Please contact your teacher." |

Every request (including failures) is logged and visible to the teacher at `/admin`.

## Notes
- CheerpJ downloads the JVM on first load (cached afterwards) and needs access to `cjrtnc.leaningtech.com`.
- The free CheerpJ license has conditions; check the license before using it for paid tutoring.
- `tools/solutions/` contains reference solutions. If the repo is public, students can see them; make the repo private if needed.

## Step-through debugger

In a ticket, **🐞 Debug** runs `main` one statement at a time and shows the call stack, variables, arrays and
objects with reference arrows (the same memory view as the Knowledge Space traces). Students click left of a line
number (or the number itself) to set a breakpoint; the chips above the toolbar take an optional Java condition such
as `row == 7`, so it pauses there only when that is true.

How it works: the in-browser JVM has no debugger interface, so the runner compiles an *instrumented copy* of the
code. `tutor.Instrument` (using ecj's parser) inserts `tutor.T.at(file, line, names, values)` before every statement
and loop check, and wraps method bodies in `T.enter(..) / T.exit()`; only same-line text is inserted, so line
numbers stay correct. `tutor.T` records a snapshot per step from the first breakpoint hit (max 1000 steps; long
arrays and lists show the first 24 items). `src/lib/debugger.ts` turns the snapshots into trace steps and notes;
everything is recorded up front, so stepping backwards works. Rebuild the jar with `runtime-java/build.sh` after
changing the Java side and check every ticket with `tools/verify-debugger.mjs`.

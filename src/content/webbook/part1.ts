import type { WebTopic } from "./types";

/** Part I · The big picture: client and server, HTTP messages, methods, status codes, DevTools, URLs and DNS. */
export const PART1: WebTopic[] = [
  {
    id: "client-server",
    part: "p1",
    node: "server",
    adds: ["browser", "server"],
    title: "Client and server: two computers talking",
    summary: "Every web app is a conversation: a client asks, a server answers. Start here, with only two boxes on the map.",
    minutes: 10,
    sections: [
      {
        type: "markdown",
        md: `Open any app on your phone: Instagram, LINE, a bus timetable. The app on your phone does not contain every photo, message or bus time in the world. It **asks another computer** for what it needs, and that computer **answers**.

That is the whole idea of the web, and the map above starts with only these two boxes:

- The **client** is the program that asks. On the web, it is usually your **browser** (Chrome, Safari, Edge), or a phone app.
- The **server** is the program that answers. It runs on a computer somewhere else that is always on, waiting for questions.

The question is called a **request**, and the answer is a **response**. One request always gets one response, and **the client always speaks first**: a server never phones you out of nowhere; it only answers.`,
      },
      {
        type: "callout",
        tone: "lead",
        md: "**The Java bridge.** A request is like **calling a method on an object that lives on another computer**. The method name and arguments travel to the server as text; the server runs the method; the return value travels back as text. Everything else in this book is the details of that one idea.",
      },
      {
        type: "markdown",
        md: `## Why split an app into two programs?

Imagine the volunteer sign-up app with **no server**: each volunteer's phone keeps its own list of shifts.

- Amy signs up for Saturday on her phone. Ben's phone still shows the shift as empty, because nothing told it.
- The coordinator changes the time. Nobody else's copy changes.
- Amy loses her phone. Her sign-ups are gone.

A server fixes all three: there is **one** shared copy of the data, kept in one place, and every client asks that one place. That is why nearly every app that involves more than one person has a server.

## One server, many clients

| | Client | Server |
|---|---|---|
| How many? | one per user (thousands) | one (or a few identical copies) |
| Where does it run? | the user's device | a computer you control, in a data center |
| When does it run? | while the user has the app open | all the time |
| Who can see its code? | the user (more on this in Part II) | only you |
| Speaks first? | yes, always | no, it only answers |

## "Server" means two things

People say *server* for both the **computer** (a machine in a data center) and the **program** running on it (your back-end code). Usually the program is what matters. In fact, while you develop, the server program runs on **your own laptop**: the client (your browser) and the server are then two programs on the same machine, and the server's address is \`localhost\`, which simply means "this computer".`,
      },
      {
        type: "quiz",
        id: "client-server-quiz",
        title: "Check yourself",
        questions: [
          {
            q: "You open the volunteer app and the list of shifts appears. Who spoke first?",
            options: ["The server sent the list when it noticed you", "The browser (client) sent a request, the server answered", "Both at the same time"],
            answer: 1,
            explain: "The client always starts the conversation with a request; the server only ever answers.",
          },
          {
            q: "Why does the shift list live on the server and not on each volunteer's phone?",
            options: ["Phones cannot store lists", "So every volunteer sees the same, up-to-date data in one shared place", "Servers are faster than phones"],
            answer: 1,
            explain: "One shared copy means a sign-up made on one phone is seen on every other phone.",
          },
          {
            q: "In the Java bridge, what plays the part of a method's return value?",
            options: ["The request", "The response", "The server"],
            answer: 1,
            explain: "The request carries the 'method name and arguments'; the response carries back the result.",
          },
          {
            q: "You run the back end on your laptop and open `http://localhost:8080` in your browser. Where is the server?",
            options: ["In a data center", "On your own laptop", "Inside the browser"],
            answer: 1,
            explain: "localhost means 'this computer': client and server are two programs on the same machine.",
          },
        ],
      },
      {
        type: "markdown",
        md: `## Where this book goes next

Each chapter adds a part to the map. By the end, the single box called *Server* will have opened up into a web server, your own API code, a login system and a database, all running on a hosting service, and you will be able to follow one click through every part.`,
      },
    ],
  },
  {
    id: "http-messages",
    part: "p1",
    node: "internet",
    adds: ["internet"],
    title: "HTTP: what a request and a response look like",
    summary: "Client and server agree on one language, HTTP. A message is plain text with a first line, headers and an optional body.",
    minutes: 12,
    sections: [
      {
        type: "markdown",
        md: `A client and a server may be written in different languages (JavaScript in the browser, Java on the server), so they need a shared language for their messages. On the web that language is **HTTP** (HyperText Transfer Protocol).

The surprising part: an HTTP message is mostly **plain text** you can read. Every request and every response has the same three-part shape:

1. **A first line**: for a request, *what* you want (method, path, version); for a response, *how it went* (version, status code).
2. **Headers**: \`Name: value\` lines with extra information about the message.
3. **A blank line, then the body** (optional): the actual data, often JSON.

Click each line below to see what it does.`,
      },
      { type: "widget", widget: "http-anatomy" },
      {
        type: "markdown",
        md: `## Headers you will meet again

| Header | Sent in | Meaning |
|---|---|---|
| \`Host\` | request | which site you want (one server can host many) |
| \`Content-Type\` | both | what format the body is in: \`application/json\`, \`text/html\` … |
| \`Accept\` | request | what format the client would like back |
| \`Cookie\` / \`Set-Cookie\` | request / response | how the server remembers you (Part V) |
| \`Location\` | response | where a newly created thing lives |
| \`Content-Length\` | both | how many bytes the body has, so the reader knows where it ends |

## Two facts about HTTP that shape everything

**HTTP is stateless.** Each request is complete on its own; the server does not automatically remember the previous one. That is why every request repeats the \`Host\`, the cookie, and so on. Chapter "Login and sessions" shows how sites remember you anyway.

**HTTPS is HTTP inside an encrypted tunnel.** The messages are exactly the same, but nobody between you and the server (the café Wi-Fi, your internet provider) can read or change them. Real apps always use HTTPS; you will see plain \`http://\` only on \`localhost\` while developing.`,
      },
      {
        type: "callout",
        tone: "info",
        md: "Newer versions (HTTP/2 and HTTP/3) pack the same information into a faster binary format, but the method, path, headers, status and body mean exactly the same. DevTools shows them as text either way.",
      },
      {
        type: "quiz",
        id: "http-messages-quiz",
        title: "Read the messages",
        questions: [
          {
            q: "In this request, what is the path?",
            code: "GET /api/shifts?date=2026-12-06 HTTP/1.1\nHost: volunteer.example.org\nAccept: application/json",
            options: ["volunteer.example.org", "/api/shifts?date=2026-12-06", "application/json"],
            answer: 1,
            explain: "The first line is METHOD PATH VERSION. The path (with its query string) says which resource; Host says which site.",
          },
          {
            q: "How does the server know where the headers end and the body starts?",
            options: ["The body is always on line 4", "An empty line separates them", "The body is in a header called Body"],
            answer: 1,
            explain: "Headers end at the first blank line; everything after it is the body.",
          },
          {
            q: "A response starts with `HTTP/1.1 404 Not Found`. What does the number tell the client?",
            options: ["How many bytes follow", "How the request went (here: the thing asked for does not exist)", "The server's port"],
            answer: 1,
            explain: "That is the status code. The chapter on status codes is all about them.",
          },
          {
            q: "The server answered request 1 with your shift list. Does it automatically know that request 2 is from the same person?",
            options: ["Yes, servers remember every client", "No, HTTP is stateless; each request must carry what the server needs, such as a cookie"],
            answer: 1,
            explain: "Statelessness is why cookies and sessions exist.",
          },
        ],
      },
    ],
  },
  {
    id: "http-methods",
    part: "p1",
    node: "internet",
    title: "HTTP methods: GET, POST, PUT, PATCH, DELETE",
    summary: "Send real-looking requests to a pretend server and watch the data change. Learn what each method promises, and why that promise matters.",
    minutes: 15,
    sections: [
      {
        type: "markdown",
        md: `Every HTTP request starts with a **method**: a verb saying what kind of thing you want done to the resource named by the **path**.

| Method | Meaning | Safe? | Idempotent? |
|---|---|---|---|
| **GET** | read | ✅ | ✅ |
| **POST** | create (or run an action) | ❌ | ❌ |
| **PUT** | replace with exactly this | ❌ | ✅ |
| **PATCH** | change some fields | ❌ | not guaranteed |
| **DELETE** | remove | ❌ | ✅ |

- **Safe** = never changes data. Browsers, search engines and link previews may send GETs on their own, so a GET must never delete or create anything.
- **Idempotent** = sending it twice leaves the data the same as sending it once. That matters because networks fail: if a request times out, can the app simply send it again? For PUT and DELETE, yes. For POST, a retry might create a duplicate signup.

Try it: send requests to the pretend server below. Use **Send again** to see idempotency for yourself.`,
      },
      { type: "widget", widget: "http-playground" },
      {
        type: "quiz",
        id: "http-methods-quiz",
        title: "Use the playground to answer",
        questions: [
          { q: "Send the POST preset (create a shift) **twice**. How many new shifts exist?", options: ["1", "2"], answer: 1, explain: "POST is not idempotent: each one creates a new resource with a new id." },
          { q: "Send the PUT preset for shift 2 **twice**. What changes after the second time?", options: ["A second copy of shift 2", "Nothing: shift 2 already looks exactly like that", "Shift 2 is deleted"], answer: 1, explain: "PUT replaces the resource with what you send; doing it again gives the same result." },
          { q: "Send `PUT /api/shifts/1` with only `{\"slots\": 8}` in the body. What happens?", options: ["200, only slots change", "400 Bad Request: PUT needs the whole shift", "201 Created"], answer: 1, explain: "PUT means \"replace with exactly this\", so a partial body is incomplete. To change one field, use PATCH." },
          { q: "DELETE shift 3, then send the same DELETE again. What do you get the second time?", options: ["204 again", "404 Not Found", "500 Server Error"], answer: 1, explain: "It is already gone, so 404. The data ends up the same either way, which is why DELETE still counts as idempotent." },
          { q: "Send `DELETE /api/shifts` (no id). What status comes back, and which header tells you what *is* allowed?", options: ["404 · Location", "405 · Allow", "400 · Content-Type"], answer: 1, explain: "The path exists but not with that method: 405 Method Not Allowed, with an Allow header listing GET, POST." },
        ],
      },
    ],
  },
  {
    id: "status-codes",
    part: "p1",
    node: "internet",
    title: "Status codes: what the server is telling you",
    summary: "The three-digit number at the top of every response. The first digit already says who is at fault.",
    minutes: 6,
    sections: [
      {
        type: "markdown",
        md: `The status code is the server's one-number summary, so the front end can react without reading the whole body. The **first digit** groups them:

| Range | Meaning | Common ones |
|---|---|---|
| **2xx** | it worked | 200 OK · 201 Created · 204 No Content |
| **3xx** | look somewhere else | 301 Moved Permanently · 304 Not Modified |
| **4xx** | **your request** has a problem | 400 Bad Request · 401 Unauthorized · 403 Forbidden · 404 Not Found · 405 Method Not Allowed · 409 Conflict |
| **5xx** | **the server** has a problem | 500 Internal Server Error · 503 Service Unavailable |

Why it matters when debugging: a 4xx means "fix what you sent"; a 5xx means "the server crashed or is down; your request may have been fine".

**401 vs 403:** 401 = "I don't know who you are" (log in). 403 = "I know who you are, and you're not allowed".`,
      },
      {
        type: "quiz",
        id: "status-quiz",
        title: "Which status should the server send?",
        questions: [
          { q: "A volunteer signs up for a shift; the signup is saved.", options: ["200", "201", "204"], answer: 1, explain: "Something new was created: 201 Created." },
          { q: "The app asks for shift 99, which doesn't exist.", options: ["400", "404", "500"], answer: 1, explain: "The request is fine; the resource isn't there." },
          { q: "The JSON body is missing a closing brace.", options: ["400", "409", "500"], answer: 0, explain: "The client sent something the server cannot understand." },
          { q: "Someone not logged in opens the coordinator page's data.", options: ["401", "403", "404"], answer: 0, explain: "The server doesn't know who is asking yet: 401." },
          { q: "A logged-in volunteer tries to delete a shift, which only coordinators may do.", options: ["401", "403", "405"], answer: 1, explain: "Known user, not allowed: 403 Forbidden." },
          { q: "The shift is already full.", options: ["400", "409", "503"], answer: 1, explain: "The request makes sense but conflicts with the current state: 409 Conflict." },
          { q: "The server code throws a NullPointerException while handling the request.", options: ["400", "404", "500"], answer: 2, explain: "A bug on the server side: 500 Internal Server Error." },
        ],
      },
    ],
  },
  {
    id: "devtools-network",
    part: "p1",
    node: "browser",
    title: "DevTools: the Network tab",
    summary: "Watch every request a page makes: method, status, headers, payload and response. Practise on a simulated panel, then on the real thing.",
    minutes: 15,
    sections: [
      {
        type: "markdown",
        md: `When a page "doesn't work", the first question a web developer asks is: **what did the browser send, and what came back?** The Network tab answers exactly that, for every request.

**Open DevTools:** press **F12** (Windows) or **⌘ ⌥ I** (Mac), or right-click the page → *Inspect*. Then pick the **Network** tab.

What you see:

| Column / tab | What it tells you |
|---|---|
| **Name** | the last part of the URL that was requested |
| **Method** | GET, POST, … |
| **Status** | the server's answer: 200, 201, 404, … |
| **Type** | \`document\` (a page), \`fetch\` (a request made by JavaScript), \`script\`, \`stylesheet\`, \`png\` … |
| **Headers** tab | full URL, method, status, request and response headers |
| **Payload** tab | the data the browser sent (query string or body) |
| **Preview / Response** | what the server sent back (formatted / raw) |

Tips: the **Fetch/XHR** filter hides everything except data requests. **Preserve log** keeps the list when the page reloads. The list only records requests made **while DevTools is open**, so open it first, then reload.

## Practice panel

This is a simulated volunteer app with a simulated Network panel. Use the app on the left (load it, sign up, cancel), then inspect the requests to answer the questions below. Every answer can be found in the panel.`,
      },
      { type: "widget", widget: "network-panel" },
      {
        type: "quiz",
        id: "network-sim-quiz",
        title: "Find the answers in the practice panel",
        questions: [
          {
            q: "Press **Load page**. Which request returned the list of shifts, and with which method?",
            options: ["shifts · GET", "shifts · POST", "index.html · GET", "app.js · GET"],
            answer: 0,
            explain: "The page (index.html) and its script (app.js) load first; then the script fetches the data with GET /api/shifts (type fetch).",
          },
          {
            q: "Turn on the **Fetch/XHR** filter after loading the page. How many requests are left?",
            options: ["1", "2", "4"],
            answer: 1,
            explain: "Only requests made by JavaScript remain: shifts and me. The page, the script and the stylesheet are hidden.",
          },
          {
            q: "Sign up for **Reading buddies**. What status code did the sign-up request get?",
            options: ["200 OK", "201 Created", "204 No Content"],
            answer: 1,
            explain: "A POST that creates something answers 201 Created. Look at the Status column or the Headers tab.",
          },
          {
            q: "Open the sign-up request's **Payload** tab. What did the browser send?",
            options: ['{"volunteer": "Amy"}', '{"shiftId": 3}', "Nothing; the data was in the URL"],
            answer: 0,
            explain: "The shift is identified by the path (/api/shifts/3/signups); the body only carries who is signing up.",
          },
          {
            q: "In the same request's response headers, what is the **Location**?",
            options: ["/api/shifts/3", "/api/signups/3", "/api/signups/2"],
            answer: 1,
            explain: "201 Created usually comes with a Location header saying where the new resource lives: the new signup got id 3. (/api/shifts/3 is the shift, not the signup.)",
          },
          {
            q: "Sign up for Reading buddies **again**. What happens, and why?",
            options: ["201 again, a second signup", "409 Conflict: Amy is already signed up", "404 Not Found"],
            answer: 1,
            explain: "409 Conflict means the request was understood but clashes with the current state of the data. The Response tab says why.",
          },
          {
            q: "Cancel the signup. Which method and status does that request show?",
            options: ["POST · 200", "DELETE · 204", "DELETE · 404"],
            answer: 1,
            explain: "DELETE removes the resource; 204 No Content means \"done, nothing to send back\", which is why the Response tab is empty.",
          },
        ],
      },
      {
        type: "markdown",
        md: `## Now the real thing

Do this on **this website**:

1. Open the **Dashboard** in a new tab and open DevTools → **Network**.
2. Reload the page (**F5** or **⌘ R**).
3. Turn on the **Fetch/XHR** filter and click the request named **issued** (its full path is \`/api/tickets/issued\`). It is how the site finds out which tickets your teacher has switched on.
4. Look at its **Headers** and **Preview** tabs to answer the questions.`,
      },
      {
        type: "quiz",
        id: "network-real-quiz",
        title: "On the real Dashboard",
        questions: [
          {
            q: "Which method does the `issued` request use?",
            options: ["GET", "POST", "PUT"],
            answer: 0,
            explain: "It only reads the teacher's settings, so it is a GET.",
          },
          {
            q: "In its **Response Headers**, what is the `content-type`?",
            options: ["text/html", "application/json", "image/png"],
            answer: 1,
            explain: "The API answers with JSON, and says so in the content-type header (charset details may follow).",
          },
          {
            q: "In the **Preview** tab, what is the top-level key of the JSON object?",
            options: ["tickets", "overrides", "issued"],
            answer: 1,
            explain: "The response looks like {\"overrides\": {…}}: ticket ids the teacher switched on or off.",
          },
          {
            q: "The Network list was empty when you first opened DevTools. Why?",
            options: [
              "The page made no requests",
              "DevTools only records requests made while it is open, so you have to reload",
              "Requests are hidden until you log in",
            ],
            answer: 1,
            explain: "Open DevTools first, then reload. Turn on Preserve log if you need requests from before a page navigation.",
          },
        ],
      },
    ],
  },
  {
    id: "dns",
    part: "p1",
    node: "dns",
    adds: ["dns"],
    title: "URLs and DNS: finding the server",
    summary: "Take a URL apart and see which part of the map uses each piece. Then follow how DNS turns a name into an address.",
    minutes: 12,
    sections: [
      {
        type: "markdown",
        md: `## Anatomy of a URL

Every request starts from a **URL**. Each part of it is used by a different part of the map:

\`\`\`text
https://volunteer.example.org:443/api/shifts?date=2026-12-06#top
└─┬─┘   └─────────┬─────────┘ └┬┘└────┬────┘ └──────┬──────┘ └┬┘
scheme          host          port   path        query     fragment
\`\`\`

| Part | Example | Used by | Meaning |
|---|---|---|---|
| **scheme** | \`https\` | browser | which protocol: \`https\` (encrypted) or \`http\` |
| **host** | \`volunteer.example.org\` | **DNS** | which computer: looked up to get an IP address |
| **port** | \`443\` | the server computer | which program on it; left out when it is the default (80 for http, 443 for https) |
| **path** | \`/api/shifts\` | **your server code** | which resource |
| **query** | \`?date=2026-12-06\` | your server code | extra options: filter, sort, search, page. \`name=value\` pairs joined by \`&\` |
| **fragment** | \`#top\` | **only the browser** | a spot on the page. It is never sent to the server |

So the browser uses the host to find the computer (this chapter), the port to reach the right program on it (the web-server chapter), and sends the path and query in the request's first line, as you saw in the HTTP chapter.`,
      },
      {
        type: "quiz",
        id: "url-quiz",
        title: "Take a URL apart",
        questions: [
          { q: "In `http://localhost:8080/api/shifts/3?full=true`, what is the path?", options: ["localhost:8080", "/api/shifts/3", "full=true"], answer: 1, explain: "The path starts at the first / after the host and port and ends before the ?." },
          { q: "Which part of a URL does DNS look up?", options: ["The host", "The path", "The query"], answer: 0, explain: "DNS only knows about names of computers, not about paths." },
          { q: "Is the `#top` part of `https://example.org/help#top` sent to the server?", options: ["Yes, in the path", "No, the browser keeps it to itself"], answer: 1, explain: "The fragment only tells the browser where to scroll." },
          { q: "Why does `https://volunteer.example.org/` not show a port?", options: ["It has no port", "443 is the default for https, so it can be left out"], answer: 1, explain: "Every connection has a port; the default one is just not written." },
        ],
      },
      {
        type: "markdown",
        md: `## DNS: from a name to an addressComputers on the internet find each other by **IP address** (like \`203.0.113.42\`), but people remember names. **DNS** (the Domain Name System) is the internet's phone book.

Why a chain of servers instead of one big list? No single server could handle every lookup in the world, and every organization wants to manage its own names. So the work is split: the **root** knows who handles \`.org\`, the \`.org\` servers know who handles \`example.org\`, and that organization's server knows the actual address.

Why caching? Asking the whole chain every time would be slow. Answers are remembered for a while (the *TTL*), so the second lookup is almost instant.`,
      },
      { type: "widget", widget: "dns-lookup" },
      {
        type: "quiz",
        id: "dns-quiz",
        title: "Check yourself",
        questions: [
          { q: "Run the lookup twice. Why is the second one so much faster?", options: ["The server got faster", "The answer was cached and the chain was skipped", "DNS was turned off"], answer: 1, explain: "Answers are cached for their TTL." },
          { q: "A site changes to a new server address, but some people still reach the old one for a while. Why?", options: ["Their browsers are broken", "Their cached DNS answer has not expired yet", "DNS does not allow changes"], answer: 1, explain: "Until the cached answer's TTL runs out, they keep using the old address." },
        ],
      },
    ],
  },
];

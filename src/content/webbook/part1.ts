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
    summary: "Client and server agree on one language, HTTP. Take one request and one response apart, line by line, and meet the status code: the server's one-number answer.",
    minutes: 20,
    sections: [
      {
        type: "markdown",
        md: `The browser and the server may be written in different programming languages (JavaScript in the browser, Java on the server), and they run on different computers. To understand each other, they follow a shared set of rules for their messages: **HTTP** (HyperText Transfer Protocol). A *protocol* is just an agreed way of talking, like the rule that a letter has an address on the envelope and the message inside.

That picture is worth keeping:

- the internet is the postal service: it carries **envelopes** from one computer's address to another (the next chapters and the DNS chapter show how addresses work);
- **HTTP is what is written on the paper inside**: what you want, some extra notes, and maybe something attached.

The surprising part is that an HTTP message is **plain text** that you can read. This chapter reads one request and its response, one line at a time.`,
      },
      {
        type: "markdown",
        md: `## 1 · The request: what the client wants

Here is the request the volunteer app sends when Amy signs up for shift 3. Click each line.`,
      },
      { type: "widget", widget: "http-anatomy", config: "request" },
      {
        type: "markdown",
        md: `A request has up to four parts, always in this order.

**① The request line** is the most important line. It has three pieces separated by spaces:

\`\`\`text
POST   /api/shifts/3/signups   HTTP/1.1
└┬─┘   └─────────┬─────────┘   └──┬───┘
method         path            version
\`\`\`

- The **method** is a verb: *what kind of thing* you want done. \`GET\` = "give me", \`POST\` = "here is something new", \`PUT\`/\`PATCH\` = "change this", \`DELETE\` = "remove this". Chapter 4 is all about them.
- The **path** names *which thing*: here, the sign-ups of shift 3. It is the part of the address after the website's name.
- The **version** of HTTP. You can ignore it.

**② Headers** are extra notes, one per line, always \`Name: value\`. They are like what is written on the outside of a parcel: who it is for, what is inside, how to handle it. A request usually has between five and twenty of them. You only need a few:

| Header | Means |
|---|---|
| \`Host: volunteer.example.org\` | which website (one server computer can host many) |
| \`Content-Type: application/json\` | "the body I am sending is JSON" |
| \`Accept: application/json\` | "please answer in JSON" |
| \`Cookie: session=s1x42\` | who is asking (the login chapter) |

**③ An empty line** marks the end of the headers. That is how the server knows where the notes stop.

**④ The body** is the data itself, here \`{"volunteer": "Amy"}\`. Only some requests have one: a \`GET\` just asks, so its body is empty; a \`POST\` that creates something carries the new data.`,
      },
      {
        type: "quiz",
        id: "http-request-quiz",
        title: "Read a request",
        questions: [
          {
            q: "In this request, what is the **method** and what is the **path**?",
            code: "GET /api/shifts HTTP/1.1\nHost: volunteer.example.org\nAccept: application/json",
            options: ["GET and volunteer.example.org", "GET and /api/shifts", "HTTP/1.1 and /api/shifts"],
            answer: 1,
            explain: "The first line is METHOD PATH VERSION. The site's name is in the Host header, not in the path.",
          },
          {
            q: "Why does that GET request have no body?",
            options: ["It was cut off", "A GET only asks for something; the path already says what", "Headers replace the body"],
            answer: 1,
            explain: "Bodies carry data you send. Asking for the shift list needs no data.",
          },
          {
            q: "How does the server know where the headers end and the body starts?",
            options: ["The body is always on line 4", "An empty line separates them", "There is a header called Body"],
            answer: 1,
            explain: "Headers continue until the first empty line.",
          },
        ],
      },
      {
        type: "markdown",
        md: `## 2 · The response: how it went

Every request gets exactly one response. It has the same shape, with one difference: the first line is a **status line**.`,
      },
      { type: "widget", widget: "http-anatomy", config: "response" },
      {
        type: "markdown",
        md: `\`\`\`text
HTTP/1.1   201   Created
└──┬───┘   └┬┘   └──┬──┘
 version  code   reason (for humans)
\`\`\`

## 3 · Status codes: the server's one-number answer

Imagine ordering at a restaurant counter. The answer can be "here you go", "we've moved to the counter next door", "we don't have that dish", or "sorry, the kitchen is on fire". The **status code** is that answer as a three-digit number, so a program can react without reading any text.

You never need to memorize all of them, because **the first digit tells you the family**:

| First digit | Family | Restaurant version | In one sentence |
|---|---|---|---|
| **2**xx | Success | "Here you go" | It worked. |
| **3**xx | Redirection | "We moved, go next door" | What you want is somewhere else; the browser usually follows by itself. |
| **4**xx | Client error | "We don't have that" / "you can't order that" | **Your request** has a problem. Fix what you sent. |
| **5**xx | Server error | "The kitchen is on fire" | **The server** failed; your request may have been fine. |

And the handful you will meet all the time:

| Code | Name | When you see it |
|---|---|---|
| **200** | OK | the normal "it worked, here is the answer" |
| **201** | Created | something new was made (Amy's sign-up), and a \`Location\` header says where it lives |
| **204** | No Content | it worked, and there is nothing to send back (after deleting something) |
| **301** | Moved Permanently | the address changed; a \`Location\` header gives the new one. Type \`http://\` in front of many sites and you get a 301 to the \`https://\` version |
| **400** | Bad Request | the data you sent does not make sense (an empty name, broken JSON) |
| **401** | Unauthorized | "log in first" |
| **403** | Forbidden | "I know who you are, and you may not do this" |
| **404** | Not Found | there is nothing at that path |
| **500** | Internal Server Error | the server's code crashed: usually a bug for the back-end developer to fix |

Chapter 5 practises choosing the right code for each situation. For now, the first digit is enough: **2 good, 3 look elsewhere, 4 your fault, 5 server's fault.**

## 4 · Response headers and body

Response headers work exactly like request headers: \`Content-Type\` says what the body is (\`application/json\` for data, \`text/html\` for a web page), \`Location\` says where something new or moved lives, \`Set-Cookie\` asks the browser to remember something. Then an empty line, then the **body**: here, the new sign-up as JSON, including the \`id\` the server gave it.`,
      },
      {
        type: "quiz",
        id: "http-response-quiz",
        title: "Read a response",
        questions: [
          {
            q: "A response starts with `HTTP/1.1 404 Not Found`. What happened?",
            options: ["The server crashed", "The request reached the server, but there is nothing at that path", "The internet connection failed"],
            answer: 1,
            explain: "A 404 is an answer from the server: it is there, but the thing you asked for is not.",
          },
          {
            q: "Your page shows an error. The status is **503**. Before reading anything else, what do you know?",
            options: ["Your request was wrong", "The problem is on the server side", "It actually worked"],
            answer: 1,
            explain: "5xx means the server could not handle it (503: temporarily unavailable, for example while it restarts).",
          },
          {
            q: "Which status fits \"the sign-up was saved, here it is\"?",
            options: ["200 OK", "201 Created", "204 No Content"],
            answer: 1,
            explain: "Something new was created: 201, with its address in the Location header.",
          },
          {
            q: "You open `http://volunteer.example.org` and end up on `https://volunteer.example.org`. What did the first response most likely say?",
            options: ["200", "301 with a Location header", "404"],
            answer: 1,
            explain: "A redirect: the browser read the Location header and asked again at the new address.",
          },
        ],
      },
      {
        type: "markdown",
        md: `## 5 · Two facts about HTTP that shape everything

**HTTP is stateless.** Each request is complete on its own, and the server does not automatically remember the previous one, just as a shop assistant serving a queue does not remember your last visit. That is why every request repeats the \`Host\`, the cookie, and so on. The login chapter shows how sites remember you anyway.

**HTTPS is HTTP in a sealed envelope.** The messages are exactly the same, but they are encrypted, so nobody between you and the server (the café Wi-Fi, your internet provider) can read or change them. Real apps always use HTTPS; you see plain \`http://\` only on \`localhost\` while developing.

You have now read messages on paper. In the next chapter you watch **real** ones fly past in your own browser.`,
      },
      {
        type: "callout",
        tone: "info",
        md: "Newer versions (HTTP/2 and HTTP/3) pack the same information into a faster binary format, but the method, path, headers, status and body mean exactly the same. DevTools shows them as text either way.",
      },
    ],
  },
  {
    id: "devtools-network",
    part: "p1",
    node: "browser",
    title: "See it for real: DevTools and the Network tab",
    summary: "Open your browser's DevTools, press buttons that send real requests to this website's server, and find every answer in the Network tab.",
    minutes: 25,
    sections: [
      {
        type: "markdown",
        md: `Every browser has a built-in toolbox for web developers called **DevTools**. Its **Network** tab lists every request the page sends and every response that comes back: method, path, status, headers, body. When an app "doesn't work", the first question a web developer asks is: **what did the browser send, and what came back?** The Network tab answers that.

This chapter is hands-on. You need a computer (not a phone) with Chrome, Edge or Firefox.

## Step 0 · Open DevTools on this page

1. Press **F12** (Windows) or **⌘ ⌥ I** (Mac). Or right-click anywhere on this page → **Inspect**.
2. At the top of the panel that opens, click the **Network** tab. (If you don't see it, click **»** to show more tabs.)
3. Click the **Fetch/XHR** filter button. It hides pictures, styles and scripts, and keeps only the data requests that the page's code sends.
4. Keep this panel open for the whole chapter. **DevTools only records requests made while it is open.**

## How to read the Network tab

Each request is one **row**. The columns you need:

| Column | Shows |
|---|---|
| **Name** | the last part of the path (\`shifts\`, \`signups\`, …) |
| **Status** | the status code; failed requests are shown in red |
| **Type** | \`fetch\` for data requests made by the page's code |

Click a row to open its details, then use the tabs along the top:

| Tab | Shows | Where it is in the message |
|---|---|---|
| **Headers** | *General*: URL, method, status. Then *Response Headers* and *Request Headers* | the first line and the headers |
| **Payload** | the data the browser sent (only for requests that have a body) | the request body |
| **Preview** | the response body, formatted (JSON as a tree you can open) | the response body |
| **Response** | the response body, raw text | the response body |

Two useful buttons: **🚫 Clear** empties the list, and **Preserve log** keeps the list when the page reloads or changes.

## The lab

Press each button **with the Network tab open**. A new row appears for each request. The page does not show you the answers: find them in DevTools, then answer here. The \`x-lab-code\` questions use a value that changes on every request, so the only place to find it is the Network tab.`,
      },
      { type: "widget", widget: "network-lab" },
      {
        type: "callout",
        tone: "lead",
        md: "**Make it a habit.** Whenever something on a web page does not work (your own project included), open the Network tab first: Was a request sent? With what method, path and body? Which status came back, and what does the response body say? Most bugs are found in those four questions.",
      },
      {
        type: "markdown",
        md: `## Bonus: the same request from the terminal

DevTools is not the only way to see HTTP. The command-line tool \`curl\` (installed on Mac, Linux and Windows 10+) sends a request and prints the answer. \`-i\` shows the status line and headers too:

\`\`\`text
curl -i https://<this website>/api/lab/shifts
\`\`\`

Replace \`<this website>\` with the address in your browser's address bar. You will see the same status, headers and JSON body you found in DevTools, with no browser involved. Later, you will test your own Spring Boot API exactly like this.

## No computer right now?

On a phone or tablet you cannot open DevTools. This practice panel imitates the Network tab, so you can learn where things are; do the real lab above when you are at a computer.`,
      },
      { type: "widget", widget: "network-panel" },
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
    title: "Status codes: choosing the right answer",
    summary: "When you write the server, which code should it send? The common codes in detail, the decisions people get wrong, and practice.",
    minutes: 12,
    sections: [
      {
        type: "markdown",
        md: `Chapter 2 gave you the families (**2 good, 3 look elsewhere, 4 your fault, 5 server's fault**) and the lab showed real ones. This chapter is about the other side: when **you** write the server, which code should it send? Picking well matters, because the front end, other developers and tools all decide what to do from this one number.

## The codes in more detail

| Code | Send it when | Example in the volunteer app |
|---|---|---|
| **200** OK | a read or change worked and you send data back | the shift list; the updated shift after a PATCH |
| **201** Created | a POST made something new; add a \`Location\` header | a new sign-up |
| **204** No Content | it worked and there is nothing to say | a sign-up was cancelled |
| **301** Moved Permanently | an address changed for good; browsers and search engines remember the new one | \`/shifts\` moved to \`/api/shifts\` |
| **302** Found | a temporary redirect: "go there this time" | after logging in, go to the page you wanted |
| **304** Not Modified | the browser already has the latest copy; nothing is re-sent (caching) | the logo you loaded yesterday |
| **400** Bad Request | the data is broken or breaks a rule | an empty name, slots = -3, JSON missing a brace |
| **401** Unauthorized | the server does not know who you are | no login, or the session expired |
| **403** Forbidden | it knows who you are, and you are not allowed | a volunteer deleting a shift (coordinators only) |
| **404** Not Found | nothing exists at that path | shift 99 |
| **405** Method Not Allowed | the path exists, but not with that method | \`DELETE /api/shifts\` (the whole list) |
| **409** Conflict | the request is valid but clashes with the current data | the shift is full; already signed up |
| **500** Internal Server Error | your code threw an exception you did not handle | a NullPointerException |
| **503** Service Unavailable | the server is overloaded or restarting | a free host waking up |

## Three decisions people get wrong

- **401 or 403?** Ask: *would logging in help?* If yes, 401. If the user is logged in and still may not, 403.
- **400 or 409?** 400 when the request is wrong **on its own** (an empty name is always wrong). 409 when it is fine on its own but **the current data** makes it impossible (a full shift: the same request would have worked yesterday).
- **Never answer an error with 200.** Some APIs send \`200\` with \`{"error": "full"}\` in the body. Then the browser, DevTools and every tool believe it worked. Let the status code tell the truth, and explain the details in the body.

A **500** should never be sent on purpose. It means "my code crashed". When you see one in your own project, the server's log has the exception and the line number.`,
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

import type { WebTopic } from "./types";

/** Part II · The front end: where code runs, HTML pages and forms. */
export const PART2: WebTopic[] = [
  {
    id: "front-vs-back",
    part: "p2",
    node: "browser",
    title: "Front end vs back end: where does code run?",
    summary: "Code in the browser is visible to and changeable by the user; code on the server is not. That decides where each rule must live.",
    minutes: 6,
    sections: [
      {
        type: "markdown",
        md: `A web app is **two programs** talking over HTTP:

- the **front end** runs in each user's browser (HTML, CSS, JavaScript). Anyone can open DevTools, read it, and even change it.
- the **back end** runs on a server you control. Users only see what it sends back.

That one fact decides where things belong:

| Belongs in the front end | Belongs in the back end |
|---|---|
| layout, buttons, animations | the database and its password |
| quick checks to help the user ("this field is empty") | the **real** checks (is the shift full? is this user allowed?) |
| remembering what is open on screen | anything every user must see the same way |

A front-end check is a convenience, not protection: someone can skip the page entirely and send a request with any tool. So every rule that matters is checked again on the server.`,
      },
      {
        type: "quiz",
        id: "front-back-quiz",
        title: "Where should it run?",
        questions: [
          { q: "The rule \"a shift cannot have more volunteers than slots\".", options: ["Front end only", "Back end (front end may also warn early)", "Either; it doesn't matter"], answer: 1, explain: "Users can bypass the page, so only the server can enforce it. Showing \"Full\" on the page is a nice extra." },
          { q: "The database password.", options: ["Front end", "Back end"], answer: 1, explain: "Everything in the front end can be read in DevTools." },
          { q: "Opening and closing a \"details\" panel when a card is clicked.", options: ["Front end", "Back end"], answer: 0, explain: "Pure display, nothing to protect; no reason to ask the server." },
          { q: "Showing a red border while an email field is empty.", options: ["Front end", "Back end"], answer: 0, explain: "Instant feedback for the user. The server still validates the email when the form arrives." },
        ],
      },
    ],
  },
  {
    id: "html-forms",
    part: "p2",
    node: "browser",
    title: "HTML pages and forms: where requests come from",
    summary: "A page is a tree of HTML elements. A form turns what the user typed into an HTTP request.",
    minutes: 10,
    sections: [
      {
        type: "markdown",
        md: `Every web app starts as **HTML**: a description of what is on the page (headings, buttons, inputs). **CSS** describes how it looks, and **JavaScript** makes it react.

Why care about HTML forms? Because a form is the oldest, simplest way a page sends data to a server, and it shows the two most common HTTP methods side by side:

- \`method="get"\`: the form's values go into the **URL** as a query string (\`?name=Amy&shift=3\`). Fine for searches; bad for anything private, since URLs end up in history and logs.
- \`method="post"\`: the values go in the request **body**. Used for creating or changing data.

Edit the HTML below, then submit the form in the preview. The panel shows the exact request the browser would send. (Nothing is really sent.)`,
      },
      { type: "widget", widget: "html-playground" },
      {
        type: "quiz",
        id: "html-forms-quiz",
        title: "Try it, then answer",
        questions: [
          {
            q: "Switch the form to method=\"get\" and submit it. Where do the values end up?",
            options: ["In the request body", "In the URL, after a ?", "In a cookie"],
            answer: 1,
            explain: "GET has no body, so the browser appends the values to the URL as a query string.",
          },
          {
            q: "Which input attribute decides the name of the value sent to the server?",
            options: ["id", "name", "placeholder"],
            answer: 1,
            explain: "Only inputs with a name are sent, as name=value. id is for CSS/JS and labels; placeholder is only a hint.",
          },
          {
            q: "Why should a sign-up form that stores data use POST rather than GET?",
            options: [
              "POST is faster",
              "GET is meant to only read; data in the URL ends up in history and logs, and a GET can be repeated by accident",
              "GET cannot send text",
            ],
            answer: 1,
            explain: "GET should be safe to repeat (crawlers and browsers prefetch links). Changing data belongs in POST, with the values in the body.",
          },
        ],
      },
    ],
  },
];

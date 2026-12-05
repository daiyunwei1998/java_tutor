import type { Sprint } from "../../types";
import { knowledge } from "./knowledge";

/** A review sprint: no tickets and no new exercises. Students read the textbook's code step by step. */
export const sprintRecursion: Sprint = {
  id: "recursion",
  number: 3,
  topic: "Recursion",
  unit: "Runestone CSJava Unit 11",
  status: "current",
  project: {
    name: "Recursion review",
    company: "",
    tagline: "Read recursive code until you can say what it does.",
    description: "Step through the textbook's recursive methods, predict each move, then do the textbook's code practice.",
    techLead: { name: "Kai", role: "Game Lead", avatar: "🕹️" },
  },
  reviewIntro:
    "Four short lessons, about 36 minutes in total, using the code from CSJava Unit 11. Press Next, and answer each Predict question before moving on. Then use the rest of your session for the textbook's code practice (11.6).",
  tickets: [],
  knowledge,
};

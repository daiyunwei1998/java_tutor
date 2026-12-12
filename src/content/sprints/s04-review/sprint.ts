import type { Sprint } from "../../types";
import { tickets } from "./tickets";

export const sprintReview: Sprint = {
  id: "review",
  number: 4,
  topic: "Unit 1–10 Review",
  unit: "Runestone CSJava Units 1–10 (every Coding Practice exercise)",
  status: "current",
  dates: "12/12",
  project: {
    name: "Big Review",
    company: "",
    tagline: "Five programs that cover Units 1–10.",
    description: "先找錯，再寫 4 個大程式：旅行預算器（Unit 1–5）、成績工具箱（Unit 7–8）、銀行帳戶（Unit 6、10）、座位表（Unit 9）。每寫完一個 method 就按 ✓ Test。",
    techLead: { name: "Kai", role: "Game Lead", avatar: "🕹️" },
  },
  tickets,
};

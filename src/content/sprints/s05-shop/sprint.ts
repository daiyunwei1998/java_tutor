import type { Sprint } from "../../types";
import { tickets } from "./tickets";

/** Unit 1–10 review as one running program (a drink shop). Lean: lessons, visualizations and live teacher help only. */
export const sprintShop: Sprint = {
  id: "shop",
  number: 5,
  topic: "Java Unit 1–10 完整複習",
  unit: "Runestone CSJava Units 1–10",
  status: "current",
  lean: true,
  project: {
    name: "Java Unit 1–10 完整複習",
    company: "",
    tagline: "從一杯飲料寫到一間店。",
    description: "從算一杯飲料的錢開始，一路寫到一間店。每一關都用到前一關的東西，請照順序做。",
    techLead: { name: "Teacher", role: "", avatar: "🧋" },
  },
  tickets,
};

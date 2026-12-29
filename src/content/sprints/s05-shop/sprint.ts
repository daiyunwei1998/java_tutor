import type { Sprint } from "../../types";
import { tickets } from "./tickets";

/** Unit 1–10 review in five problems that build on each other. Lean: lessons, visualizations and live teacher help only. */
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
    tagline: "從五個大題，做完 Coding Practice 難不倒你。",
    description: "五個大題，一題比一題順。先自己寫，再改一行，說出會怎樣和為什麼。",
    techLead: { name: "Teacher", role: "", avatar: "🧋" },
  },
  tickets,
};

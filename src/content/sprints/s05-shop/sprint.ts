import type { Sprint } from "../../types";
import { tickets } from "./tickets";

/** Unit 1–10 review in ten problems, one per topic. Lean: lessons, visualizations and live teacher help only. */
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
    tagline: "十題做完，Coding Practice 難不倒你。",
    description: "十題，每題一個主題。先自己寫，再改一行，說出會怎樣和為什麼。",
    techLead: { name: "Teacher", role: "", avatar: "🧋" },
  },
  tickets,
};

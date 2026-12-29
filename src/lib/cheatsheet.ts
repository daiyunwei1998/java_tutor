import { CHEAT_CARDS } from "@/content/sprints/s05-shop/cheatsheet";
import type { Sprint } from "@/content/types";
import { ticketKey, type Store } from "./progress";

/**
 * One piece's state, stored in the cheat sheet ticket's answers as "locked,misses,forgot,retest".
 * retest: taken out to try again; right on the first try then clears the misses, so it leaves the review list.
 */
export type CardState = { locked: boolean; miss: number; forgot: boolean; retest: boolean };

export const cardKey = (id: string) => `cs:${id}`;

export function cardState(answers: Record<string, string>, id: string): CardState {
  const [l, m, f, r] = (answers[cardKey(id)] ?? "0,0,0,0").split(",").map(Number);
  return { locked: l === 1, miss: m || 0, forgot: f === 1, retest: r === 1 };
}

export const encodeCard = (s: CardState) => `${s.locked ? 1 : 0},${s.miss},${s.forgot ? 1 : 0},${s.retest ? 1 : 0}`;
export const needsReview = (s: CardState) => s.forgot || s.miss > 0;

export function cheatProgress(answers: Record<string, string>) {
  const states = CHEAT_CARDS.map((c) => cardState(answers, c.id));
  return { total: states.length, locked: states.filter((s) => s.locked).length, review: states.filter(needsReview).length };
}

/** A question the student got wrong inside a lesson. */
export type LessonMistake = { key: string; ticketId: string; lesson: string; question: string; code?: string; answer: string; explain?: string };

/** Wrong choice questions and fill-table rows from every lesson of the sprint. */
export function lessonMistakes(store: Store | null, sprint: Sprint): LessonMistake[] {
  const out: LessonMistake[] = [];
  for (const t of sprint.tickets) {
    const st = store?.tickets[ticketKey(sprint.id, t.id)];
    if (!st) continue;
    for (const b of t.blocks) {
      if (b.type === "predict") {
        const p = st.predictions[b.id];
        if (p !== undefined && p !== b.answer) {
          out.push({ key: b.id, ticketId: t.id, lesson: t.title, question: b.question, code: b.code, answer: b.options[b.answer], explain: b.explain });
        }
      } else if (b.type === "anatomy") {
        b.parts.forEach((x, k) => {
          const p = st.predictions[`${b.id}:${k}`];
          if (p !== undefined && p !== x.answer) out.push({ key: `${b.id}:${k}`, ticketId: t.id, lesson: t.title, question: x.q, code: b.code.replace(/[⟦⟧]/g, ""), answer: x.options[x.answer], explain: x.explain });
        });
      } else if (b.type === "cloze") {
        for (const k of (st.answers?.[`${b.id}:miss`] ?? "").split(",").filter(Boolean).map(Number)) {
          const x = b.blanks[k];
          if (x) out.push({ key: `${b.id}:${k}`, ticketId: t.id, lesson: t.title, question: x.ask, answer: `\`${Array.isArray(x.a) ? x.a[0] : x.a}\`` });
        }
      } else if (b.type === "fill-table") {
        for (const r of (st.answers?.[`${b.id}:miss`] ?? "").split(",").filter(Boolean)) {
          const row = b.rows[Number(r)];
          if (!row) continue;
          out.push({
            key: `${b.id}:${r}`,
            ticketId: t.id,
            lesson: t.title,
            question: row.filter((c) => typeof c === "string").join("　"),
            code: b.code,
            answer: row.flatMap((c, k) => (typeof c === "string" ? [] : [`${b.head[k] === "答案" ? "" : `${b.head[k]}：`}\`${Array.isArray(c.a) ? c.a[0] : c.a}\``])).join("；"),
          });
        }
      }
    }
  }
  return out;
}

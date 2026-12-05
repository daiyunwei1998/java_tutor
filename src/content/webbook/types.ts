/** Types shared by the Web Map book chapters (src/content/webmap.ts assembles them). */

export type WebWidgetId =
  | "http-playground"
  | "http-anatomy"
  | "rest-designer"
  | "html-playground"
  | "json-java"
  | "crud-table"
  | "dns-lookup"
  | "auth-demo"
  | "network-panel"
  | "network-lab"
  | "sql-playground"
  | "injection-demo"
  | "orm-viewer"
  | "full-map";

export type QuizQuestion = { q: string; code?: string; options: string[]; answer: number; explain: string };

export type WebSection =
  | { type: "markdown"; md: string }
  | { type: "callout"; tone: "info" | "warn" | "lead"; md: string }
  /** `config` picks a variant, e.g. which exercise set a SQL playground shows. */
  | { type: "widget"; widget: WebWidgetId; config?: string }
  | { type: "quiz"; id: string; title?: string; questions: QuizQuestion[] };

export type MapNodeId = "browser" | "server" | "dns" | "internet" | "webserver" | "api" | "auth" | "db" | "hosting";
export type MapZone = "client" | "network" | "server" | "data" | "ops";
export type PartId = "p1" | "p2" | "p3" | "p4" | "p5";

export type WebTopic = {
  id: string;
  part: PartId;
  /** The map part this chapter is about (its chapters are listed when the part is clicked on the full map). */
  node: MapNodeId;
  title: string;
  summary: string;
  minutes: number;
  /** Parts this chapter puts on the map. */
  adds?: MapNodeId[];
  /** Parts this chapter takes off the map because a more detailed part replaces them. */
  removes?: MapNodeId[];
  sections: WebSection[];
};

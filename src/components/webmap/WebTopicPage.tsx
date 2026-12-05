"use client";

import Link from "next/link";
import { Markdown } from "@/components/Markdown";
import { chapterNumber, getWebTopic, MAP_NODES, mapAt, PARTS, WEB_TOPICS, type WebWidgetId } from "@/content/webmap";
import { InfraMap } from "./InfraMap";
import { MapDiagram } from "./MapDiagram";
import { Quiz } from "./Quiz";
import { AuthDemo } from "./widgets/AuthDemo";
import { CrudTable } from "./widgets/CrudTable";
import { DnsLookup } from "./widgets/DnsLookup";
import { HtmlPlayground } from "./widgets/HtmlPlayground";
import { HttpAnatomy } from "./widgets/HttpAnatomy";
import { HttpPlayground } from "./widgets/HttpPlayground";
import { InjectionDemo } from "./widgets/InjectionDemo";
import { JsonJava } from "./widgets/JsonJava";
import { NetworkLab } from "./widgets/NetworkLab";
import { NetworkPanel } from "./widgets/NetworkPanel";
import { OrmViewer } from "./widgets/OrmViewer";
import { RestDesigner } from "./widgets/RestDesigner";
import { SqlPlayground } from "./widgets/SqlPlayground";

function Widget({ id, config }: { id: WebWidgetId; config?: string }) {
  switch (id) {
    case "http-playground": return <HttpPlayground />;
    case "http-anatomy": return <HttpAnatomy only={config === "request" || config === "response" ? config : undefined} />;
    case "rest-designer": return <RestDesigner />;
    case "html-playground": return <HtmlPlayground />;
    case "json-java": return <JsonJava />;
    case "crud-table": return <CrudTable />;
    case "dns-lookup": return <DnsLookup />;
    case "auth-demo": return <AuthDemo />;
    case "network-panel": return <NetworkPanel />;
    case "network-lab": return <NetworkLab />;
    case "sql-playground": return <SqlPlayground set={config ?? "select"} />;
    case "injection-demo": return <InjectionDemo />;
    case "orm-viewer": return <OrmViewer />;
    case "full-map": return <InfraMap />;
  }
}

/** The map as it stands at this chapter, with the parts this chapter adds marked NEW. */
function ChapterMap({ topicId }: { topicId: string }) {
  const { visible, fresh } = mapAt(topicId);
  const names = MAP_NODES.filter((n) => fresh.has(n.id)).map((n) => n.label);
  return (
    <figure className="wm-chapter-map">
      <div className="wm-map-scroll">
        <MapDiagram visible={visible} fresh={fresh} ariaLabel={`The web map so far: ${MAP_NODES.filter((n) => visible.has(n.id)).map((n) => n.label).join(", ")}`} />
      </div>
      <figcaption className="small muted">
        {names.length ? <>New on the map in this chapter: <strong>{names.join(" and ")}</strong></> : "The map so far"}
      </figcaption>
    </figure>
  );
}

/** One chapter of the Web Map book: the map so far, then explanations, hands-on widgets and quizzes. */
export function WebTopicPage({ topicId }: { topicId: string }) {
  const topic = getWebTopic(topicId)!;
  const part = PARTS.find((p) => p.id === topic.part)!;
  const partNo = PARTS.indexOf(part) + 1;
  const n = chapterNumber(topic.id);
  const prev = WEB_TOPICS[n - 2];
  const next = WEB_TOPICS[n];
  const showMap = topic.sections.every((s) => !(s.type === "widget" && s.widget === "full-map"));

  return (
    <article className="page wm-topic">
      <p className="muted small" style={{ margin: 0 }}>
        <Link href="/web-map">← Contents</Link> · Part {partNo}: {part.title} · Chapter {n} of {WEB_TOPICS.length} · {topic.minutes} min
      </p>
      <h1>
        <span className="wm-chapter-no">{n}</span> {topic.title}
      </h1>
      <p className="muted k-lead">{topic.summary}</p>
      {showMap && <ChapterMap topicId={topic.id} />}
      {topic.sections.map((s, i) => {
        switch (s.type) {
          case "markdown":
            return <Markdown key={i}>{s.md}</Markdown>;
          case "callout":
            return <div key={i} className={`callout ${s.tone}`}><Markdown>{s.md}</Markdown></div>;
          case "widget":
            return <Widget key={i} id={s.widget} config={s.config} />;
          case "quiz":
            return <Quiz key={i} id={s.id} title={s.title} questions={s.questions} />;
        }
      })}
      <div className="row" style={{ justifyContent: "space-between", marginTop: 24, flexWrap: "wrap", gap: 8 }}>
        {prev ? <Link className="btn" href={`/web-map/${prev.id}`}>← {n - 1}. {prev.title}</Link> : <span />}
        {next ? <Link className="btn primary" href={`/web-map/${next.id}`}>{n + 1}. {next.title} →</Link> : <Link className="btn primary" href="/web-map">Back to the contents</Link>}
      </div>
    </article>
  );
}

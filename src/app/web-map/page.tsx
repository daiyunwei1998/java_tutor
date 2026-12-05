import Link from "next/link";
import { chapterNumber, PARTS, WEB_TOPICS } from "@/content/webmap";

export const metadata = { title: "Web Map · How a web app works" };

/** The book's contents page: parts and chapters in reading order. */
export default function WebMapPage() {
  const total = WEB_TOPICS.reduce((m, t) => m + t.minutes, 0);
  return (
    <div className="page wm-topic">
      <p className="muted small" style={{ margin: 0 }}>Software project · Web architecture</p>
      <h1>🗺️ How a web app works</h1>
      <p className="muted k-lead">
        A short book in {WEB_TOPICS.length} chapters (about {Math.round(total / 60)} hours). It starts with just two boxes, a client and a server, and every chapter
        adds one part to the map until you can follow a single click through the whole system. The running example is a volunteer-shift sign-up app with a
        Spring Boot back end. Every chapter has hands-on widgets and questions you answer by trying things.
      </p>
      <p>
        <Link className="btn primary" href={`/web-map/${WEB_TOPICS[0].id}`}>Start reading: 1. {WEB_TOPICS[0].title} →</Link>
      </p>
      {PARTS.map((p, i) => (
        <section key={p.id} className="wm-part">
          <h2>Part {i + 1} · {p.title}</h2>
          <p className="muted" style={{ marginTop: 0 }}>{p.blurb}</p>
          {WEB_TOPICS.filter((t) => t.part === p.id).map((t) => (
            <Link key={t.id} href={`/web-map/${t.id}`} className="wm-topic-link wm-toc-item">
              <span className="wm-chapter-no">{chapterNumber(t.id)}</span>
              <span>
                <strong>{t.title}</strong>
                <span className="small muted" style={{ display: "block" }}>{t.summary}</span>
              </span>
              <span className="small muted wm-toc-min">{t.minutes} min</span>
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}

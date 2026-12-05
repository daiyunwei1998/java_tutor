"use client";

import { MAP_EDGES, MAP_HOSTS, MAP_NODES, MAP_ZONES, type MapNode, type MapNodeId } from "@/content/webmap";

export const MAP_W = 1200;
const FULL_H = 660;
/** Height when the bottom "Where it all runs" row is not on the map yet. */
const SHORT_H = 500;

export const nodeSize = (n: MapNode) => (n.id === "hosting" ? { w: 320, h: 92 } : { w: 228, h: 100 });
const byId = Object.fromEntries(MAP_NODES.map((n) => [n.id, n])) as Record<MapNodeId, MapNode>;

/** Point where the line from a node's center toward (tx, ty) leaves the node's box. */
function anchor(n: MapNode, tx: number, ty: number) {
  const { w, h } = nodeSize(n);
  const dx = tx - n.x, dy = ty - n.y;
  const t = Math.min(dx ? w / 2 / Math.abs(dx) : Infinity, dy ? h / 2 / Math.abs(dy) : Infinity);
  return { x: n.x + dx * t, y: n.y + dy * t };
}

export function edgePoints(a: MapNodeId, b: MapNodeId) {
  const A = byId[a], B = byId[b];
  return { p: anchor(A, B.x, B.y), q: anchor(B, A.x, A.y) };
}

type Props = {
  /** Parts on the map; all of them when omitted. */
  visible?: Set<MapNodeId>;
  /** Parts added in the current chapter: drawn highlighted with a "new" tag. */
  fresh?: Set<MapNodeId>;
  selected?: MapNodeId | null;
  lit?: Set<MapNodeId>;
  litEdge?: [MapNodeId, MapNodeId] | null;
  /** Small label in a node's corner (e.g. "3 chapters"). */
  corner?: (id: MapNodeId) => string | undefined;
  onSelect?: (id: MapNodeId) => void;
  ariaLabel: string;
};

/** The architecture diagram, drawn for any set of visible parts. Used by every chapter and by the full interactive map. */
export function MapDiagram({ visible, fresh, selected, lit, litEdge, corner, onSelect, ariaLabel }: Props) {
  const shows = (id: MapNodeId) => !visible || visible.has(id);
  const nodes = MAP_NODES.filter((n) => shows(n.id));
  const zones = MAP_ZONES.filter((z) => z.id === "network" || nodes.some((n) => n.zone === z.id));
  const edges = MAP_EDGES.filter((e) => shows(e.from) && shows(e.to) && !(e.until && shows(e.until)));
  const H = shows("hosting") ? FULL_H : SHORT_H;
  // Crop the empty right-hand side while the data column is not on the map yet.
  const W = Math.min(MAP_W, Math.max(...zones.map((z) => z.x + z.w)) + 20);
  const litKey = litEdge ? `${litEdge[0]}-${litEdge[1]}` : null;

  return (
    <svg className="wm-map" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel}>
      <defs>
        <marker id="wm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor" style={{ color: "var(--muted)" }} />
        </marker>
      </defs>
      {zones.map((z) => (
        <g key={z.id}>
          <rect className="wm-zone" x={z.x} y={z.y} width={z.w} height={z.h} rx={14} />
          <text className="wm-zone-label" x={z.x + 14} y={z.y + 24}>{z.label}</text>
        </g>
      ))}
      {shows("hosting") && (
        <>
          {MAP_HOSTS.filter((h) => zones.some((z) => z.id === h.to)).map((h) => {
            const host = byId.hosting;
            const zone = MAP_ZONES.find((z) => z.id === h.to)!;
            const top = host.y - nodeSize(host).h / 2;
            return (
              <path key={h.to} className="wm-edge dashed" d={`M${h.x},${zone.y + zone.h} L${h.x},${zone.y + zone.h + 8} L${h.x < host.x ? host.x - 60 : host.x + 60},${top}`} markerEnd="url(#wm-arrow)" />
            );
          })}
          <text className="wm-edge-label" x={850} y={548}>the server and the database run here</text>
        </>
      )}
      {edges.map((e) => {
        const { p, q } = edgePoints(e.from, e.to);
        const on = litKey === `${e.from}-${e.to}` || litKey === `${e.to}-${e.from}`;
        return (
          <g key={`${e.from}-${e.to}`}>
            <line className={`wm-edge${on ? " on" : ""}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} markerEnd="url(#wm-arrow)" markerStart="url(#wm-arrow)" />
            {e.label && e.at && <text className="wm-edge-label" x={e.at[0]} y={e.at[1]} textAnchor="middle">{e.label}</text>}
          </g>
        );
      })}
      {litEdge && shows(litEdge[0]) && shows(litEdge[1]) && (() => {
        const { p, q } = edgePoints(litEdge[0], litEdge[1]);
        return (
          <circle key={litKey} r={9} className="wm-packet">
            <animateMotion dur="1.4s" repeatCount="indefinite" path={`M${p.x},${p.y} L${q.x},${q.y}`} />
          </circle>
        );
      })()}
      {nodes.map((n) => {
        const { w, h } = nodeSize(n);
        const isNew = fresh?.has(n.id);
        const cls = `wm-node${onSelect ? "" : " static"}${selected === n.id ? " selected" : ""}${lit?.has(n.id) ? " lit" : ""}${isNew ? " fresh" : ""}`;
        const label = corner?.(n.id);
        const interactive = onSelect
          ? {
              role: "button",
              tabIndex: 0,
              "aria-label": `${n.label}${label ? `: ${label}` : ""}`,
              "aria-pressed": selected === n.id,
              onClick: () => onSelect(n.id),
              onKeyDown: (e: React.KeyboardEvent) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onSelect(n.id)),
            }
          : {};
        return (
          <g key={n.id} className={cls} {...interactive}>
            <rect x={n.x - w / 2} y={n.y - h / 2} width={w} height={h} rx={14} />
            <text x={n.x} y={n.y - 14} textAnchor="middle" fontSize={28}>{n.icon}</text>
            <text className="wm-title" x={n.x} y={n.y + 16} textAnchor="middle">{n.label}</text>
            <text className="wm-sub" x={n.x} y={n.y + 37} textAnchor="middle">{n.sub}</text>
            {label && <text className="wm-count" x={n.x + w / 2 - 10} y={n.y - h / 2 + 20} textAnchor="end">{label}</text>}
            {isNew && (
              <g>
                <rect className="wm-new" x={n.x - w / 2 + 8} y={n.y - h / 2 + 7} width={46} height={20} rx={10} />
                <text className="wm-new-text" x={n.x - w / 2 + 31} y={n.y - h / 2 + 21} textAnchor="middle">NEW</text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

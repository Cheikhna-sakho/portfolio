import type { Dictionary } from "@/i18n/dictionaries";
import styles from "./WidgetDiagram.module.css";

type Labels = Dictionary["projects"]["widgetDiagram"];
type Box = { x: number; y: number; w: number; h: number; title: string; note?: string };
type Arrow = { n: number; d: string; cx: number; cy: number };
type Layout = {
  id: string;
  className: string;
  width: number;
  height: number;
  zones: { x: number; y: number; w: number; h: number; title: string }[];
  page: { x: number; y: number; w: number; h: number };
  boxes: Box[];
  arrows: Arrow[];
  noCache: { x: number; y: number; anchor: "start" | "middle" };
};

function Drawing({ layout, labels }: { layout: Layout; labels: Labels }) {
  const { id, zones, page, boxes, arrows, noCache } = layout;
  return (
    <svg
      className={`${styles.svg} ${layout.className}`}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
    >
      <title id={`${id}-title`}>{labels.title}</title>
      <desc id={`${id}-desc`}>{labels.description}</desc>
      <defs>
        <marker id={`${id}-head`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 10 5 0 10z" className={styles.head} />
        </marker>
      </defs>

      {zones.map((zone) => (
        <g key={zone.title}>
          <rect x={zone.x} y={zone.y} width={zone.w} height={zone.h} rx="10" className={styles.zone} />
          <text x={zone.x + 18} y={zone.y + 29} className={styles.zoneTitle}>
            {zone.title}
          </text>
        </g>
      ))}

      <rect x={page.x} y={page.y} width={page.w} height={page.h} rx="8" className={styles.page} />
      <text x={page.x + 16} y={page.y + 25} className={styles.boxTitle}>
        {labels.page}
      </text>

      {boxes.map((box) => (
        <g key={box.title}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="8" className={styles.box} />
          <text x={box.x + 16} y={box.y + (box.note ? box.h / 2 - 4 : box.h / 2 + 5)} className={styles.boxTitle}>
            {box.title}
          </text>
          {box.note && (
            <text x={box.x + 16} y={box.y + box.h / 2 + 17} className={styles.boxNote}>
              {box.note}
            </text>
          )}
        </g>
      ))}

      {arrows.map((arrow) => (
        <g key={arrow.n}>
          <path d={arrow.d} className={styles.arrow} markerEnd={`url(#${id}-head)`} />
          <circle cx={arrow.cx} cy={arrow.cy} r="11" className={styles.badge} />
          <text x={arrow.cx} y={arrow.cy + 4} textAnchor="middle" className={styles.badgeText}>
            {arrow.n}
          </text>
        </g>
      ))}

      <text x={noCache.x} y={noCache.y} textAnchor={noCache.anchor} className={styles.noCache}>
        {labels.noCache}
      </text>
    </svg>
  );
}

/** Generic picture of a server-rendered embedded widget: no client name, address or API path. */
export function WidgetDiagram({ labels }: { labels: Labels }) {
  const script = { title: labels.script, note: labels.scriptNote };
  const widget = { title: labels.widget, note: labels.widgetNote };
  const server = { title: labels.server, note: labels.serverNote };
  const database = { title: labels.database };

  const wide: Layout = {
    id: "widget-wide",
    className: styles.wide,
    width: 960,
    height: 380,
    zones: [
      { x: 1, y: 1, w: 400, h: 378, title: labels.merchant },
      { x: 559, y: 1, w: 400, h: 378, title: labels.service },
    ],
    page: { x: 21, y: 48, w: 360, h: 312 },
    boxes: [
      { x: 41, y: 110, w: 320, h: 84, ...script },
      { x: 41, y: 252, w: 320, h: 84, ...widget },
      { x: 579, y: 110, w: 360, h: 84, ...server },
      { x: 579, y: 252, w: 360, h: 84, ...database },
    ],
    arrows: [
      { n: 1, d: "M152 68H331V107", cx: 240, cy: 68 },
      { n: 2, d: "M361 134H576", cx: 480, cy: 134 },
      { n: 3, d: "M759 194V249", cx: 759, cy: 221 },
      { n: 4, d: "M579 170H364", cx: 480, cy: 170 },
      { n: 5, d: "M201 194V249", cx: 201, cy: 221 },
    ],
    noCache: { x: 480, y: 108, anchor: "middle" },
  };

  const tall: Layout = {
    id: "widget-tall",
    className: styles.tall,
    width: 360,
    height: 612,
    zones: [
      { x: 1, y: 1, w: 358, h: 298, title: labels.merchant },
      { x: 1, y: 361, w: 358, h: 250, title: labels.service },
    ],
    page: { x: 13, y: 44, w: 334, h: 242 },
    boxes: [
      { x: 61, y: 84, w: 272, h: 66, ...widget },
      { x: 61, y: 206, w: 272, h: 66, ...script },
      { x: 27, y: 404, w: 306, h: 66, ...server },
      { x: 27, y: 526, w: 306, h: 66, ...database },
    ],
    arrows: [
      { n: 1, d: "M39 78V239H58", cx: 39, cy: 150 },
      { n: 2, d: "M230 272V401", cx: 230, cy: 330 },
      { n: 3, d: "M180 470V523", cx: 180, cy: 496 },
      { n: 4, d: "M296 404V275", cx: 296, cy: 330 },
      { n: 5, d: "M197 206V153", cx: 197, cy: 179 },
    ],
    noCache: { x: 18, y: 334, anchor: "start" },
  };

  return (
    <figure className={styles.figure} data-reveal="">
      <Drawing layout={wide} labels={labels} />
      <Drawing layout={tall} labels={labels} />
      <ol className={styles.steps}>
        {labels.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p className={styles.tradeoff}>
        <span className="mono">{labels.tradeoffLabel}</span> {labels.tradeoff}
      </p>
      <figcaption>{labels.caption}</figcaption>
    </figure>
  );
}

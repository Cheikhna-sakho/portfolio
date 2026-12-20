import type { ReactNode } from "react";
import styles from "./Diagram.module.css";

export type Box = { x: number; y: number; w: number; h: number; title: string; note?: string };
/** `label` draws a badge at (cx, cy); `head: false` leaves a plain line that joins another arrow. */
export type Arrow = { d: string; label?: string; cx?: number; cy?: number; head?: boolean; dashed?: boolean };
export type Layout = {
  id: string;
  width: number;
  height: number;
  zones?: { x: number; y: number; w: number; h: number; title: string }[];
  frame?: { x: number; y: number; w: number; h: number; title: string };
  boxes: Box[];
  arrows: Arrow[];
  notes?: { x: number; y: number; anchor: "start" | "middle"; text: string }[];
};

function Drawing({ layout, className, title, description }: { layout: Layout; className: string; title: string; description: string }) {
  const { id, zones = [], frame, boxes, arrows, notes = [] } = layout;
  return (
    <svg
      className={`${styles.svg} ${className}`}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
    >
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{description}</desc>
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

      {frame && (
        <>
          <rect x={frame.x} y={frame.y} width={frame.w} height={frame.h} rx="8" className={styles.page} />
          <text x={frame.x + 16} y={frame.y + 25} className={styles.boxTitle}>
            {frame.title}
          </text>
        </>
      )}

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
        <g key={arrow.d}>
          <path
            d={arrow.d}
            className={arrow.dashed ? `${styles.arrow} ${styles.dashed}` : styles.arrow}
            markerEnd={arrow.head === false ? undefined : `url(#${id}-head)`}
          />
          {arrow.label !== undefined && (
            <>
              <circle cx={arrow.cx} cy={arrow.cy} r="11" className={styles.badge} />
              <text x={arrow.cx} y={(arrow.cy ?? 0) + 4} textAnchor="middle" className={styles.badgeText}>
                {arrow.label}
              </text>
            </>
          )}
        </g>
      ))}

      {notes.map((note) => (
        <text key={note.text} x={note.x} y={note.y} textAnchor={note.anchor} className={styles.noCache}>
          {note.text}
        </text>
      ))}
    </svg>
  );
}

type Props = {
  title: string;
  description: string;
  wide: Layout;
  tall: Layout;
  steps: string[];
  callouts: { label: string; text: string }[];
  caption: ReactNode;
};

/** A hand-drawn schematic: a wide and a stacked drawing, the numbered steps, then the trade-off. */
export function Diagram({ title, description, wide, tall, steps, callouts, caption }: Props) {
  return (
    <figure className={styles.figure} data-reveal="">
      <Drawing layout={wide} className={styles.wide} title={title} description={description} />
      <Drawing layout={tall} className={styles.tall} title={title} description={description} />
      <ol className={styles.steps} style={{ gridTemplateRows: `repeat(${Math.ceil(steps.length / 2)}, auto)` }}>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      {callouts.map((callout) => (
        <p key={callout.label} className={styles.tradeoff}>
          <span className="mono">{callout.label}</span> {callout.text}
        </p>
      ))}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

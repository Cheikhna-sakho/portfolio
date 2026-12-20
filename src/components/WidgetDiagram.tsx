import type { Dictionary } from "@/i18n/dictionaries";
import { Diagram, type Layout } from "./Diagram";

type Labels = Dictionary["projects"]["widgetDiagram"];

/** Generic picture of a server-rendered embedded widget: no client name, address or API path. */
export function WidgetDiagram({ labels }: { labels: Labels }) {
  const script = { title: labels.script, note: labels.scriptNote };
  const widget = { title: labels.widget, note: labels.widgetNote };
  const server = { title: labels.server, note: labels.serverNote };
  const database = { title: labels.database };

  const wide: Layout = {
    id: "widget-wide",
    width: 960,
    height: 380,
    zones: [
      { x: 1, y: 1, w: 400, h: 378, title: labels.merchant },
      { x: 559, y: 1, w: 400, h: 378, title: labels.service },
    ],
    frame: { x: 21, y: 48, w: 360, h: 312, title: labels.page },
    boxes: [
      { x: 41, y: 110, w: 320, h: 84, ...script },
      { x: 41, y: 252, w: 320, h: 84, ...widget },
      { x: 579, y: 110, w: 360, h: 84, ...server },
      { x: 579, y: 252, w: 360, h: 84, ...database },
    ],
    arrows: [
      { label: "1", d: "M331 48V107", cx: 331, cy: 77 },
      { label: "2", d: "M361 134H576", cx: 480, cy: 134 },
      { label: "3", d: "M759 194V249", cx: 759, cy: 221 },
      { label: "4", d: "M579 170H364", cx: 480, cy: 170 },
      { label: "5", d: "M201 194V249", cx: 201, cy: 221 },
    ],
    notes: [{ x: 480, y: 108, anchor: "middle", text: labels.noCache }],
  };

  const tall: Layout = {
    id: "widget-tall",
    width: 360,
    height: 612,
    zones: [
      { x: 1, y: 1, w: 358, h: 298, title: labels.merchant },
      { x: 1, y: 361, w: 358, h: 250, title: labels.service },
    ],
    frame: { x: 13, y: 44, w: 334, h: 242, title: labels.page },
    boxes: [
      { x: 61, y: 84, w: 272, h: 66, ...widget },
      { x: 61, y: 206, w: 272, h: 66, ...script },
      { x: 27, y: 404, w: 306, h: 66, ...server },
      { x: 27, y: 526, w: 306, h: 66, ...database },
    ],
    arrows: [
      { label: "1", d: "M13 239H58", cx: 35, cy: 239 },
      { label: "2", d: "M230 272V401", cx: 230, cy: 330 },
      { label: "3", d: "M180 470V523", cx: 180, cy: 496 },
      { label: "4", d: "M296 404V275", cx: 296, cy: 330 },
      { label: "5", d: "M197 206V153", cx: 197, cy: 179 },
    ],
    notes: [{ x: 18, y: 334, anchor: "start", text: labels.noCache }],
  };

  return (
    <Diagram
      title={labels.title}
      description={labels.description}
      wide={wide}
      tall={tall}
      steps={labels.steps}
      callouts={[{ label: labels.tradeoffLabel, text: labels.tradeoff }]}
      caption={labels.caption}
    />
  );
}

import type { Dictionary } from "@/i18n/dictionaries";
import { Diagram, type Layout } from "./Diagram";

type Labels = Dictionary["projects"]["missionDiagram"];

/** Lifecycle of a GPConnect mission: every status change but the cancellation needs a proof. */
export function MissionDiagram({ labels }: { labels: Labels }) {
  const [pending, accepted, transit, completed, cancelled, disputed] = labels.states.map(([title, note]) => ({ title, note }));

  const wide: Layout = {
    id: "mission-wide",
    width: 960,
    height: 282,
    boxes: [
      { x: 1, y: 1, w: 178, h: 70, ...pending },
      { x: 261, y: 1, w: 178, h: 70, ...accepted },
      { x: 521, y: 1, w: 178, h: 70, ...transit },
      { x: 781, y: 1, w: 178, h: 70, ...completed },
      { x: 1, y: 211, w: 178, h: 70, ...cancelled },
      { x: 391, y: 211, w: 178, h: 70, ...disputed },
    ],
    arrows: [
      { label: "1", d: "M179 36H258", cx: 219, cy: 36 },
      { label: "2", d: "M439 36H518", cx: 479, cy: 36 },
      { label: "3", d: "M699 36H778", cx: 739, cy: 36 },
      { label: "4", d: "M350 71V140H480V208", cx: 480, cy: 172, dashed: true },
      { d: "M610 71V140H480", head: false, dashed: true },
      { d: "M820 71V140H610", head: false, dashed: true },
      { label: "5", d: "M90 71V208", cx: 90, cy: 150, dashed: true },
      { d: "M300 71V110H90", head: false, dashed: true },
      { label: "6a", d: "M569 246H870V74", cx: 720, cy: 246 },
      { label: "6b", d: "M391 246H182", cx: 286, cy: 246 },
    ],
  };

  const tall: Layout = {
    id: "mission-tall",
    width: 360,
    height: 422,
    boxes: [
      { x: 181, y: 1, w: 178, h: 60, ...pending },
      { x: 181, y: 121, w: 178, h: 60, ...accepted },
      { x: 181, y: 241, w: 178, h: 60, ...transit },
      { x: 181, y: 361, w: 178, h: 60, ...completed },
      { x: 1, y: 121, w: 140, h: 60, ...cancelled },
      { x: 1, y: 241, w: 140, h: 60, ...disputed },
    ],
    arrows: [
      { label: "1", d: "M270 61V118", cx: 270, cy: 90 },
      { label: "2", d: "M270 181V238", cx: 270, cy: 210 },
      { label: "3", d: "M270 301V358", cx: 270, cy: 330 },
      { label: "5", d: "M181 31H71V118", cx: 71, cy: 74, dashed: true },
      { d: "M181 151H144", dashed: true },
      { label: "4", d: "M205 181V211H100V238", cx: 150, cy: 211, dashed: true },
      { d: "M181 271H144", dashed: true },
      { d: "M181 376H110V304", dashed: true },
      { label: "6a", d: "M71 301V391H178", cx: 71, cy: 350 },
      { label: "6b", d: "M30 241V184", cx: 30, cy: 212 },
    ],
  };

  return (
    <Diagram
      title={labels.title}
      description={labels.description}
      wide={wide}
      tall={tall}
      steps={labels.steps}
      callouts={labels.callouts}
      caption={labels.caption}
    />
  );
}

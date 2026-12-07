import { SECTIONS, SLIDES } from "../../../data/story";
import { SET_H, STOPS } from "./layout";

// Big handwritten chapter titles, above the first drawing of each chapter.
const firsts = SECTIONS.map((sec, n) => ({ ...sec, n: n + 1, stop: STOPS[SLIDES.find((s) => s.section === sec.id).id] }));

export default function Chapters() {
  return firsts.map(({ id, label, n, stop }) => (
    <p key={id} className="chapter" style={{ left: stop.x - 330, top: stop.y - SET_H / 2 - 95 }}>
      <span className="chapter-n">chapter {n}</span> {label}
    </p>
  ));
}

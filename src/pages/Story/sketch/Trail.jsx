import { SLIDES } from "../../../data/story";
import { RULER_YEARS, STOP_YEARS, WORK_ROW_Y, anchorOf, yearToX, TRAIL_DROP } from "./layout";

// The pencil line that joins the drawings. Each leg inks in once you pass it.
const PAD = 1000;
const ids = SLIDES.map((s) => s.id);
const points = ids.map(anchorOf);
const xs = points.map((p) => p.x);
const ys = points.map((p) => p.y);
const box = { x: Math.min(...xs) - PAD, y: Math.min(...ys) - PAD, w: Math.max(...xs) - Math.min(...xs) + PAD * 2, h: Math.max(...ys) - Math.min(...ys) + PAD * 2 };
const RULER_Y = WORK_ROW_Y + TRAIL_DROP;

// How the pencil gets from one anchor to the next, without crossing a drawing:
// long jumps swoop below the row; drops go down first; climbs go across first.
function leg(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (Math.abs(dx) > 3000) {
    const dip = Math.max(a.y, b.y) + 420;
    return `M${a.x} ${a.y}C${a.x + 300} ${dip} ${b.x - 300} ${dip} ${b.x} ${b.y}`;
  }
  if (dy > 600) return `M${a.x} ${a.y}C${a.x} ${b.y} ${a.x} ${b.y} ${b.x} ${b.y}`;
  if (dy < -600) return `M${a.x} ${a.y}C${b.x} ${a.y} ${b.x} ${a.y} ${b.x} ${b.y}`;
  const sway = dy * 0.5 || 60 * Math.sign(dx);
  return `M${a.x} ${a.y}C${a.x + dx * 0.4} ${a.y + sway} ${b.x - dx * 0.4} ${b.y - sway} ${b.x} ${b.y}`;
}
const LEGS = points.slice(1).map((p, n) => leg(points[n], p));

export default function Trail({ index }) {
  const here = points[index];
  return (
    <svg className="trail" viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      style={{ left: box.x, top: box.y, width: box.w, height: box.h }}>
      {LEGS.map((d) => <path key={d} className="trail-ghost" d={d} />)}
      {LEGS.map((d, n) => <path key={d} className={`trail-ink${n < index ? " is-drawn" : ""}`} d={d} pathLength="1" />)}
      {RULER_YEARS.map((year) => {
        const x = yearToX(year);
        const major = STOP_YEARS.includes(year);
        return (
          <g key={year} className={`tick${major ? " tick-major" : ""}`}>
            <path d={`M${x} ${RULER_Y - (major ? 16 : 9)}L${x} ${RULER_Y + (major ? 16 : 9)}`} />
            <text x={x} y={RULER_Y + (major ? 48 : 38)} textAnchor="middle">{year}</text>
          </g>
        );
      })}
      <g className="here" style={{ transform: `translate(${here.x}px, ${here.y}px)` }}>
        <circle r="22" className="here-ring" />
        <circle r="8" />
      </g>
    </svg>
  );
}

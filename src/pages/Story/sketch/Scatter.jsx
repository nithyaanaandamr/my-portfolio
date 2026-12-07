import { Doodle, Ink } from "./parts";
import { circle } from "./geometry";

// Loose bits on a sheet close to the viewer. They move faster than the drawings.
// Positions are in world px (where they'd sit at depth 1).
const BITS = [
  { x: 760, y: 360, kind: "clip" }, { x: 2250, y: 380, kind: "swirl" }, { x: 3750, y: -380, kind: "tape" },
  { x: 5050, y: 420, kind: "cross" }, { x: 5150, y: 900, kind: "clip" }, { x: 3200, y: 1720, kind: "swirl" },
  { x: 1750, y: 960, kind: "tape" }, { x: 300, y: 1700, kind: "cross" }, { x: 6200, y: 1720, kind: "tape" },
  { x: 7700, y: 1000, kind: "swirl" }, { x: 8900, y: 120, kind: "clip" }, { x: -700, y: -350, kind: "cross" },
];
const SHAPES = {
  clip: <Ink path="M30 90L30 20C30 8 50 8 50 20L50 80C50 92 70 92 70 80L70 30" tone="soft" />,
  swirl: <Ink path="M50 50m-4 0a4 4 0 1 1 8 0a10 10 0 1 1 -20 0a16 16 0 1 1 32 0a22 22 0 1 1 -44 0" tone="blue" />,
  cross: <Ink path={`M30 30L70 70M70 30L30 70${circle(50, 50, 34)}`} tone="coral" />,
  tape: <path className="scatter-tape" d="M10 40L90 30L92 56L12 66Z" />,
};

export default function Scatter({ depth }) {
  return BITS.map(({ x, y, kind }) => (
    <Doodle key={`${x},${y}`} x={x * depth} y={y * depth} w={90} h={90} vw={100} vh={100} className="scatter">
      {SHAPES[kind]}
    </Doodle>
  ));
}

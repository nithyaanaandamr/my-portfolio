// Three grids at different depths: blueprint (far), graph paper, dots (near).
// They move by background-position, so the pattern never runs out.
const GRIDS = [
  { kind: "blueprint", depth: 0.25 },
  { kind: "graph", depth: 0.5 },
  { kind: "dots", depth: 0.75 },
];
// Each grid uses two background images, so give both the same offset.
const offset = (cam, depth) => {
  const at = `${-cam.x * depth}px ${-cam.y * depth}px`;
  return `${at}, ${at}`;
};

export default function GridLayers({ cam }) {
  return GRIDS.map(({ kind, depth }) => (
    <div key={kind} className={`grid grid-${kind}`} style={{ backgroundPosition: offset(cam, depth) }} />
  ));
}

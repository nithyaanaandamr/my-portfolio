import { Doodle, Note, Scribble, Set } from "../parts";
import { Island, Ocean, Plane, Ship } from "../glyphs";

// Open sea: a ship under a straw-hat sail, islands as checkpoints, a plane for Australia.
const CHECKPOINTS = [
  { label: "LLM Gateway", x: 0, y: 100 },
  { label: "my book", x: 30, y: 215 },
  { label: "pet-slm", x: 505, y: 70 },
  { label: "ally-checker", x: 510, y: 200 },
];

export default function FutureSet({ stop, active }) {
  return (
    <Set stop={stop} active={active}>
      <Doodle x={0} y={290} w={640} h={200} vw={320} vh={100}><Ocean /></Doodle>
      <Doodle x={190} y={110} w={260} h={240} vw={130} vh={120}><Ship d={0.5} /></Doodle>
      {CHECKPOINTS.map(({ label, x, y }, n) => (
        <Doodle key={label} x={x} y={y} w={130} h={100} vw={130} vh={100}>
          <Island d={1 + n * 0.3} />
          <Scribble x={65} y={96} size={20} tone="coral" anchor="middle" d={1.6 + n * 0.3}>{label}</Scribble>
        </Doodle>
      ))}
      <Doodle x={40} y={40} w={120} h={80} vw={60} vh={40} r={-12}><Plane d={0.8} /></Doodle>
      <Note x={150} y={40} i={1} size={30} tone="coral">Australia?</Note>
      <Note x={160} y={80} i={2} size={20} tone="soft">a new chapter</Note>
    </Set>
  );
}

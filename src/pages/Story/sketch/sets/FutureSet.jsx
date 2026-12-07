import { Doodle, Note, Scribble, Set } from "../parts";
import { Horizon, Plane, Signpost } from "../glyphs";

// A road to a sunrise, a signpost of goals, a plane to a new chapter.
const ARMS = ["LLM Gateway", "pet-slm", "ally-checker", "my book"];

export default function FutureSet({ stop, active }) {
  return (
    <Set stop={stop} active={active}>
      <Doodle x={0} y={150} w={600} h={320} vw={300} vh={160}><Horizon /></Doodle>
      <Doodle x={470} y={50} w={210} h={225} vw={140} vh={150}>
        <Signpost d={0.6} />
        {ARMS.map((arm, n) => <Scribble key={arm} x={46} y={34 + n * 28} size={12} d={1 + n * 0.2}>{arm}</Scribble>)}
      </Doodle>
      <Doodle x={40} y={40} w={120} h={80} vw={60} vh={40} r={-12}><Plane d={0.8} /></Doodle>
      <Note x={150} y={40} i={1} size={30} tone="coral">Australia?</Note>
      <Note x={160} y={80} i={2} size={20} tone="soft">a new chapter</Note>
    </Set>
  );
}

import { Doodle, Note, Set } from "../parts";
import { JackCard } from "../glyphs";

// A Jack with all four suits: a bit of everything.
export default function JackSet({ stop, active }) {
  return (
    <Set stop={stop} active={active}>
      <Doodle x={190} y={30} w={260} h={380} vw={130} vh={190} r={-4}><JackCard /></Doodle>
      <Note x={20} y={90} r={-8} i={1} size={30} tone="coral">all four suits</Note>
    </Set>
  );
}

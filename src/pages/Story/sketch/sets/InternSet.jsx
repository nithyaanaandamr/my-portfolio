import { Doodle, Frame, Ink, Note, Set } from "../parts";
import { Arrow, Heart, Window } from "../glyphs";
import { circle } from "../geometry";

const LAYERS = ["View", "ViewModel", "Model"];

// A forum app window, and the layers it was built in.
export default function InternSet({ stop, active }) {
  return (
    <Set stop={stop} active={active}>
      <Doodle x={10} y={40} w={340} h={234} vw={160} vh={110}>
        <Window />
        <Ink path={circle(24, 40, 7)} d={0.5} />
        <Ink path="M38 36L110 36M38 46L90 46" tone="soft" d={0.7} />
        <Ink path="M20 58L140 58L140 80L44 80L34 88L36 80L20 80Z" d={0.9} />
        <Ink path="M28 66L110 66M28 73L80 73" tone="soft" d={1.1} />
        <Heart x={122} y={84} s={0.4} d={1.3} />
      </Doodle>
      <Note x={50} y={290} i={1} size={28}>post · comment · react</Note>
      <Doodle x={0} y={330} w={130} h={54} vw={120} vh={50} r={-8}><Arrow tone="coral" d={1.4} /></Doodle>
      <Note x={130} y={360} i={2} tone="coral" size={30}>built solo!</Note>
      {LAYERS.map((name, n) => (
        <Frame key={name} kind="card" x={410} y={40 + n * 120} w={190} h={80} r={n % 2 ? 2 : -2} i={n} tape={false} from={[140, 0]}>
          <span className="frame-label">{name}</span>
        </Frame>
      ))}
      <Doodle x={490} y={120} w={30} h={240} vw={30} vh={240}>
        <Ink path="M15 2L15 38M8 30L15 38L22 30M15 122L15 158M8 150L15 158L22 150" tone="coral" d={1.2} />
      </Doodle>
    </Set>
  );
}

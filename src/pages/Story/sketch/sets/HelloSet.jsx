import { SECTIONS } from "../../../../data/story";
import { Doodle, Frame, Scribble, Set } from "../parts";
import { Bubble, Palette, Pencil } from "../glyphs";

export default function HelloSet({ stop, active }) {
  return (
    <Set stop={stop} active={active}>
      <Doodle x={40} y={30} w={300} h={188} vw={160} vh={100}>
        <Bubble />
        <Scribble x={80} y={52} size={30} tone="coral" anchor="middle" r={-3} d={0.6}>hello!</Scribble>
      </Doodle>
      <Frame kind="sticky" tone="mustard" x={380} y={34} w={220} h={200} r={4} i={0} from={[120, -60]}>
        <p className="plan-title">today's plan</p>
        <ol className="plan">{SECTIONS.map((s) => <li key={s.id}>{s.label}</li>)}</ol>
      </Frame>
      <Frame x={70} y={250} w={250} h={210} r={-5} i={1} caption="my sketchbook" from={[-100, 80]}>
        <Doodle vw={120} vh={70}><Pencil /></Doodle>
      </Frame>
      <Doodle x={400} y={300} w={150} h={135} vw={100} vh={90}><Palette d={0.8} /></Doodle>
    </Set>
  );
}

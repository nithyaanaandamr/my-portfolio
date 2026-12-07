import { Doodle, Frame, Ink, Note, Scribble, Set } from "../parts";
import { Gear, People, Window } from "../glyphs";

// Two cursors editing one document: real-time collaboration.
export default function ZohoSet({ stop, active }) {
  return (
    <Set stop={stop} active={active}>
      <Doodle x={20} y={30} w={380} h={262} vw={160} vh={110}>
        <Window />
        <Ink path="M18 40L120 40M18 54L96 54M18 68L136 68M18 82L80 82" tone="soft" d={0.5} />
        <Ink path="M96 48L96 60" tone="coral" bold d={0.9} />
        <Ink path="M80 76L80 88" tone="blue" bold d={1} />
        <Scribble x={98} y={46} size={9} tone="coral" d={1}>you</Scribble>
        <Scribble x={82} y={98} size={9} tone="blue" d={1.1}>me</Scribble>
      </Doodle>
      <Note x={40} y={300} i={1} size={28}>typing together, live</Note>
      <Frame kind="sticky" tone="mint" x={430} y={20} w={180} h={180} r={5} i={0} caption="for everyone" from={[120, -40]}>
        <Doodle vw={100} vh={90}><People d={0.3} /></Doodle>
      </Frame>
      <Frame kind="sticky" tone="mustard" x={410} y={250} w={180} h={180} r={-4} i={1} caption="team tools" from={[120, 60]}>
        <Doodle vw={100} vh={90}><Gear d={0.3} /></Doodle>
      </Frame>
    </Set>
  );
}

import { Doodle, Ink, Note, Scribble, Set } from "../parts";
import { Bubble, Envelope, Heart, Plane } from "../glyphs";

// An envelope, a paper plane on its way, and two speech bubbles.
export default function ContactSet({ stop, active }) {
  return (
    <Set stop={stop} active={active}>
      <Doodle x={60} y={190} w={300} h={214} vw={140} vh={100}>
        <Envelope />
        <Heart x={60} y={50} s={0.5} d={1} />
      </Doodle>
      <Doodle x={300} y={20} w={330} h={260} vw={330} vh={260}>
        <Ink path="M10 240C60 200 40 140 110 130C170 122 150 200 110 190C70 180 120 90 230 60" tone="soft" d={0.4} />
        <Plane x={240} y={30} s={1.4} r={-18} d={1.2} />
      </Doodle>
      <Doodle x={20} y={10} w={250} h={156} vw={160} vh={100}>
        <Bubble d={0.6} />
        <Scribble x={80} y={52} size={26} anchor="middle" tone="coral" d={1}>let's chat</Scribble>
      </Doodle>
      <Note x={400} y={330} i={2} size={28}>say hi :)</Note>
    </Set>
  );
}

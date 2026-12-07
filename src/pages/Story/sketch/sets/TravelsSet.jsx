import { Doodle, Frame, Ink, Note, Scribble, Set } from "../parts";
import { Hills, Pin, Plane, Skyline, Waves } from "../glyphs";

// Rough map: Dubai far west, Palani south-west of Chennai, Chennai on the east coast.
const LEGS = [
  "M540 150C470 30 300 30 214 150",
  "M206 168C190 300 320 400 426 392",
  "M448 384C540 360 590 260 552 168",
];

export default function TravelsSet({ slide, stop, active }) {
  const [start, dubai, palani, back] = slide.route;
  return (
    <Set stop={stop} active={active}>
      <Doodle x={0} y={0} w={640} h={480}>
        {LEGS.map((leg, n) => <Ink key={leg} path={leg} tone="coral" bold d={0.4 + n * 0.5} />)}
        <Ink path="M228 132L214 150L236 150M410 400L426 392L412 380M560 186L552 168L540 186" tone="coral" d={1.9} />
        <Pin x={526} y={104} d={0} />
        <Pin x={190} y={108} d={0.2} tone="mustard" />
        <Pin x={418} y={344} d={0.3} tone="mint" />
        <Plane x={360} y={36} r={-170} d={0.8} />
        <Scribble x={330} y={20} size={20} anchor="middle" tone="soft" d={0.9}>1</Scribble>
        <Scribble x={186} y={300} size={20} anchor="middle" tone="soft" d={1.3}>2</Scribble>
        <Scribble x={566} y={330} size={20} anchor="middle" tone="soft" d={1.7}>3</Scribble>
      </Doodle>
      <Doodle x={470} y={196} w={140} h={50} vw={140} vh={50}><Waves d={0.6} /></Doodle>
      <Note x={498} y={60} i={0} size={30}>{start.place}</Note>
      <Note x={478} y={252} i={1} size={20} tone="soft">{start.note} + {back.note}</Note>
      <Frame x={-10} y={150} w={190} h={180} r={-6} i={1} caption={dubai.place} from={[-140, 0]}>
        <Doodle vw={140} vh={100}><Skyline d={0.3} /></Doodle>
      </Frame>
      <Frame x={196} y={300} w={190} h={180} r={4} i={2} caption={palani.place} from={[0, 140]}>
        <Doodle vw={140} vh={100}><Hills d={0.3} /></Doodle>
      </Frame>
    </Set>
  );
}

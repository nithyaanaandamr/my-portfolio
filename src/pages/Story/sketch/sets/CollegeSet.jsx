import { Doodle, Frame, Ink, Note, Scribble, Set } from "../parts";
import { Car, Cap, TrafficLight } from "../glyphs";

// Blurry blocks -> sharp picture: the image regeneration project.
const PIXELS = [[0, 0, "blue"], [1, 0, "mint"], [2, 0, "blue"], [0, 1, "mint"], [1, 1, "mustard"], [2, 1, "mint"], [0, 2, "coral"], [1, 2, "mint"], [2, 2, "coral"]];

export default function CollegeSet({ stop, active }) {
  return (
    <Set stop={stop} active={active}>
      <Doodle x={30} y={10} w={200} h={150} vw={120} vh={90}><Cap /></Doodle>
      <Note x={60} y={160} i={0} size={26}>B.E. · 9.3 / 10</Note>
      <Frame kind="card" x={250} y={30} w={360} h={170} r={2} i={0} tape caption="image regeneration" from={[120, -60]}>
        <Doodle vw={240} vh={90}>
          {PIXELS.map(([cx, cy, tone]) => (
            <rect key={`${cx}${cy}`} className={`wash tone-${tone}`} x={14 + cx * 24} y={10 + cy * 24} width="22" height="22" style={{ "--d": "0.4s" }} />
          ))}
          <Ink path="M104 46C120 38 136 38 150 46M140 38L150 46L140 54" tone="coral" d={0.8} />
          <Ink path="M164 8L230 8L230 82L164 82Z" d={1} />
          <Ink path="M170 74L190 44L204 60L214 50L226 74" d={1.2} />
        </Doodle>
      </Frame>
      <Frame kind="card" x={250} y={240} w={360} h={220} r={-2} i={1} caption="smart traffic signals" from={[120, 60]}>
        <Doodle vw={240} vh={120}>
          <TrafficLight x={20} y={0} s={0.95} />
          <Car x={100} y={46} s={1.2} d={0.6} />
          <Ink path="M92 30L214 30L214 110L92 110Z" tone="coral" d={1.1} />
          <Scribble x={96} y={24} size={14} tone="coral" d={1.3}>car</Scribble>
        </Doodle>
      </Frame>
    </Set>
  );
}

import { Doodle, Frame, Ink, Note, Set } from "../parts";
import { Arrow, Window } from "../glyphs";

// Project logos as pinned polaroids; the portfolio as a window doodle.
const SPOTS = [
  { x: 0, y: 10, r: -5, from: [-120, -40] },
  { x: 165, y: 40, r: 4, from: [0, -140] },
  { x: 330, y: 0, r: -3, from: [0, -140] },
  { x: 490, y: 34, r: 6, from: [140, -40] },
];

export default function NowSet({ slide, stop, active }) {
  const logos = slide.items.filter((it) => it.logo);
  return (
    <Set stop={stop} active={active}>
      {logos.map((item, n) => (
        <Frame key={item.title} {...SPOTS[n]} w={150} h={180} i={n} caption={item.title}>
          <img src={item.logo} alt="" className="frame-img" />
        </Frame>
      ))}
      <Doodle x={300} y={260} w={240} h={165} vw={160} vh={110}>
        <Window d={0.6} />
        <Ink path="M20 44L90 44M20 58L120 58M20 72L70 72" tone="soft" d={1.2} />
      </Doodle>
      <Doodle x={150} y={300} w={140} h={58} vw={120} vh={50} r={10}><Arrow tone="coral" d={1.4} /></Doodle>
      <Note x={40} y={300} i={4} tone="coral" size={28}>you are here</Note>
    </Set>
  );
}

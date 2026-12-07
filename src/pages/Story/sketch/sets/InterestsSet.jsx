import { Doodle, Frame, Set } from "../parts";
import { Book, Dancer, Palette, Pencil } from "../glyphs";

// One frame per interest, in data order.
const DRAWINGS = {
  fiction: { box: [100, 90], art: <Book d={0.2} /> },
  dance: { box: [110, 110], art: <Dancer d={0.2} /> },
  art: { box: [120, 90], art: <><Pencil d={0.2} /><Palette x={60} y={40} s={0.5} d={0.6} /></> },
};
const SPOTS = [
  { x: 10, y: 40, r: -6, from: [-120, -40] },
  { x: 230, y: 150, r: 3, from: [0, 160] },
  { x: 430, y: 20, r: 7, from: [120, -60] },
];

export default function InterestsSet({ slide, stop, active }) {
  return (
    <Set stop={stop} active={active}>
      {slide.items.map((item, n) => {
        const { box, art } = DRAWINGS[item.id];
        return (
          <Frame key={item.id} {...SPOTS[n]} w={200} h={220} i={n} caption={item.label}>
            <Doodle vw={box[0]} vh={box[1]}>{art}</Doodle>
          </Frame>
        );
      })}
    </Set>
  );
}

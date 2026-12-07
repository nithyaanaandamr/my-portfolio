import { Doodle, Frame, Set } from "../parts";
import { Blocks, Checkbox, Gear, People } from "../glyphs";

// One sticky note per value, in data order.
const DRAWINGS = {
  inclusivity: <People d={0.3} />,
  accountability: <Checkbox d={0.3} />,
  structure: <Blocks d={0.3} />,
  productivity: <Gear d={0.3} />,
};
const SPOTS = [
  { x: 40, y: 20, r: -4, tone: "mustard", from: [-100, -60] },
  { x: 340, y: 10, r: 3, tone: "pink", from: [100, -60] },
  { x: 60, y: 250, r: 2, tone: "mint", from: [-100, 80] },
  { x: 360, y: 240, r: -3, tone: "blue", from: [100, 80] },
];

export default function ValuesSet({ slide, stop, active }) {
  return (
    <Set stop={stop} active={active}>
      {slide.items.map((item, n) => (
        <Frame key={item.id} kind="sticky" {...SPOTS[n]} w={210} h={200} i={n} caption={item.label}>
          <Doodle vw={100} vh={90}>{DRAWINGS[item.id]}</Doodle>
        </Frame>
      ))}
    </Set>
  );
}

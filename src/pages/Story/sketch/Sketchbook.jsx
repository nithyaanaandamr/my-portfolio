import { useEffect, useRef } from "react";
import { SLIDES } from "../../../data/story";
import { PAN_MS, STOPS } from "./layout";
import { SETS } from "./sets";
import GridLayers from "./GridLayers";
import Layer from "./Layer";
import Trail from "./Trail";
import Chapters from "./Chapters";
import Scatter from "./Scatter";
import "./sketch.css";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The paper world behind the text. A "camera" pans between stops;
// layers move at different speeds (depth) for parallax. See PITFALLS.md: sketchbook world.
export default function Sketchbook({ index }) {
  const slide = SLIDES[index];
  const cam = STOPS[slide.id];
  const lens = useRef(null);

  // Pull back a little mid-move, like a camera on a dolly.
  useEffect(() => {
    if (reduced() || !lens.current?.animate) return undefined;
    const anim = lens.current.animate(
      [{ scale: 1 }, { scale: 0.86, offset: 0.45 }, { scale: 1 }],
      { duration: PAN_MS, easing: "ease-in-out" },
    );
    return () => anim.cancel();
  }, [index]);

  return (
    <div className="paper" aria-hidden="true" style={{ "--pan": `${PAN_MS}ms` }}>
      <div className="zoom">
        <div className="lens" ref={lens} style={{ rotate: `${cam.tilt}deg` }}>
          <GridLayers cam={cam} />
          <Layer cam={cam} depth={1}>
            <Trail index={index} />
            <Chapters />
            {SLIDES.map((s) => {
              const Drawing = SETS[s.id];
              return <Drawing key={s.id} slide={s} stop={STOPS[s.id]} active={s.id === slide.id} />;
            })}
          </Layer>
          <Layer cam={cam} depth={1.4}><Scatter depth={1.4} /></Layer>
        </div>
      </div>
    </div>
  );
}

import { useMemo } from "react";
import { makeLabelTexture } from "./labels";

// Billboard text. `scale` is the label height in world units.
export default function Label({ text, position, scale = 1, opacity = 1, color, size, font, weight }) {
  const { map, aspect } = useMemo(() => makeLabelTexture(text, { color, size, font, weight }), [text, color, size, font, weight]);
  return (
    <sprite position={position} scale={[scale * aspect, scale, 1]}>
      <spriteMaterial map={map} transparent opacity={opacity} depthWrite={false} />
    </sprite>
  );
}

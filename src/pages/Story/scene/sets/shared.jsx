import { useMemo } from "react";
import * as THREE from "three";
import { makeGlowTexture } from "../labels";

// Glowing solid material.
export function Neon({ color, intensity = 1.1, ...rest }) {
  return <meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} roughness={0.5} {...rest} />;
}

// Soft halo sprite (additive).
export function Halo({ color, scale = 3, position }) {
  const map = useMemo(() => makeGlowTexture(), []);
  return (
    <sprite position={position} scale={[scale, scale, 1]} renderOrder={-1}>
      <spriteMaterial map={map} color={color} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </sprite>
  );
}

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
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
    <sprite position={position} scale={[scale, scale, 1]}>
      <spriteMaterial map={map} color={color} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </sprite>
  );
}

// The little pet from pet-slm: hops, squashes, blinks.
export function Pet({ color = "#ff8f87", position }) {
  const body = useRef(null);
  const lids = useRef([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime * 2.4;
    const hop = Math.abs(Math.sin(t));
    if (body.current) {
      body.current.position.y = 0.85 + hop * 0.7;
      body.current.scale.set(1 + (1 - hop) * 0.08, 1 - (1 - hop) * 0.1, 1 + (1 - hop) * 0.08);
    }
    const blink = Math.sin(state.clock.elapsedTime * 1.3) > 0.97 ? 0.1 : 1;
    lids.current.forEach((m) => m && m.scale.set(1, blink, 1));
  });
  return (
    <group position={position} rotation={[0, 0.75, 0]}>
      <group ref={body}>
        <mesh><sphereGeometry args={[0.8, 24, 18]} /><Neon color={color} intensity={0.5} /></mesh>
        {[-0.5, 0.5].map((x) => (
          <mesh key={x} position={[x, 0.85, 0]} rotation={[0, 0, -x * 0.5]}><coneGeometry args={[0.25, 0.6, 12]} /><Neon color={color} intensity={0.5} /></mesh>
        ))}
        {[-0.3, 0.3].map((x, i) => (
          <mesh key={x} ref={(m) => { lids.current[i] = m; }} position={[x, 0.15, 0.7]}>
            <sphereGeometry args={[0.13, 12, 10]} /><meshBasicMaterial color="#111" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COLORS, eraBlend, yearToX } from "./constants";

const rand = (a, b) => a + Math.random() * (b - a);

// Far stars (static) plus drifting dust that makes camera motion readable.
function makePoints(count, spread, colorFor) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const x = rand(spread.x[0], spread.x[1]);
    positions.set([x, rand(spread.y[0], spread.y[1]), rand(spread.z[0], spread.z[1])], i * 3);
    colorFor(x, c).toArray(colors, i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return g;
}

const starTint = (x, out) => eraBlend(x, COLORS, out).lerp(new THREE.Color("#ffffff"), 0.55);

export default function Particles() {
  const dust = useRef(null);
  const stars = useMemo(
    () => makePoints(1800, { x: [yearToX(2003), yearToX(2050)], y: [14, 90], z: [-140, -20] }, starTint),
    [],
  );
  const dustGeo = useMemo(
    () => makePoints(1200, { x: [yearToX(2012), yearToX(2036)], y: [0.3, 10], z: [-14, 14] }, (x, o) => eraBlend(x, COLORS, o)),
    [],
  );
  useFrame((state) => { if (dust.current) dust.current.position.y = Math.sin(state.clock.elapsedTime / 4) * 0.4; });
  return (
    <>
      <points geometry={stars}>
        <pointsMaterial vertexColors size={0.55} sizeAttenuation transparent opacity={0.9} fog={false} />
      </points>
      <points ref={dust} geometry={dustGeo}>
        <pointsMaterial vertexColors size={0.09} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
      </points>
    </>
  );
}

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import Label from "../Label";
import { Halo, Neon, Pet } from "./shared";
import { yearToX } from "../constants";

const X = yearToX(2028);
const CYAN = "#5fd4e8";
const FLOORS = 6;
// Southern Cross: [x, y, size]
const CROSS = [[0, 3.2, 0.55], [0, -3.2, 0.65], [-2.5, 0.3, 0.45], [2.3, -0.3, 0.5], [-1, -1.3, 0.22]];

// A tower that builds itself floor by floor, forever: LLM Gateway, shipped.
function Tower({ position }) {
  const floors = useRef([]);
  useFrame((s) => {
    const built = Math.floor((s.clock.elapsedTime % 10) / 1.3);
    floors.current.forEach((g, i) => {
      if (!g) return;
      g.visible = i <= built;
      g.children[1].visible = i === built; // newest floor glows solid
    });
  });
  return (
    <group position={position}>
      {Array.from({ length: FLOORS }, (_, i) => (
        <group key={i} ref={(g) => { floors.current[i] = g; }} position={[0, 0.45 + i * 0.9, 0]}>
          <mesh><boxGeometry args={[2.6 - i * 0.12, 0.8, 2.6 - i * 0.12]} /><meshBasicMaterial color={CYAN} wireframe /></mesh>
          <mesh><boxGeometry args={[2.5 - i * 0.12, 0.75, 2.5 - i * 0.12]} /><Neon color={CYAN} intensity={0.8} transparent opacity={0.55} /></mesh>
        </group>
      ))}
      <Halo color={CYAN} scale={7} position={[0, 3, 0]} />
      <Label text="LLM Gateway, shipped" position={[0, -0.6, 1.8]} scale={0.45} font="ui-monospace, monospace" color="#d8f6fb" size={90} />
    </group>
  );
}

// Concentric rings that never stop turning: accessibility for everyone.
function Gyro({ position }) {
  const rings = useRef([]);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    rings.current.forEach((m, i) => { if (m) { m.rotation.x = t * (0.5 + i * 0.3); m.rotation.y = t * (0.35 + i * 0.25); } });
  });
  return (
    <group position={position}>
      <group position={[0, 2.3, 0]}>
        {[1.7, 1.25, 0.8].map((r, i) => (
          <mesh key={r} ref={(m) => { rings.current[i] = m; }}><torusGeometry args={[r, 0.05, 8, 48]} /><Neon color={CYAN} intensity={1.4} /></mesh>
        ))}
        <mesh><sphereGeometry args={[0.28, 16, 16]} /><Neon color="#ffffff" intensity={1.2} /></mesh>
      </group>
      <Halo color={CYAN} scale={6} position={[0, 2.3, 0]} />
      <Label text="accessible by default" position={[0, -0.6, 1.8]} scale={0.45} font="ui-monospace, monospace" color="#d8f6fb" size={90} />
    </group>
  );
}

function SouthernCross({ position }) {
  return (
    <group position={position}>
      {CROSS.map(([x, y, r]) => (
        <group key={`${x}${y}`} position={[x, y, 0]}>
          <mesh><sphereGeometry args={[r, 12, 12]} /><meshBasicMaterial color="#ffffff" fog={false} /></mesh>
          <Halo color="#bff3ff" scale={r * 9} />
        </group>
      ))}
      <Label text="Southern Cross" position={[0, -6, 0]} scale={1.4} font="Georgia, serif" color="#bff3ff" size={90} opacity={0.8} />
    </group>
  );
}

export default function FutureSet() {
  return (
    <group position={[X, 0, -3]}>
      <Tower position={[3.2, 0, 0]} />
      <group position={[-0.4, 0, 0]}>
        <Pet color="#9be8f5" position={[0, 0, 0]} />
        <Label text="pet-slm, trained" position={[0, -0.6, 1.8]} scale={0.45} font="ui-monospace, monospace" color="#d8f6fb" size={90} />
      </group>
      <Gyro position={[-3.8, 0, 0]} />
      <SouthernCross position={[8, 19, -30]} />
    </group>
  );
}

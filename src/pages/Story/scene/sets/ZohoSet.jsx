import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import Label from "../Label";
import { Halo, Neon } from "./shared";
import { yearToX } from "../constants";

const X = yearToX(2023);
const CURSORS = [
  { color: "#e8706a", fx: 0.7, fy: 0.9, ph: 0 },
  { color: "#5fd4e8", fx: 0.5, fy: 1.1, ph: 1.7 },
  { color: "#f0a35c", fx: 0.9, fy: 0.6, ph: 3.1 },
  { color: "#b79cff", fx: 0.6, fy: 0.8, ph: 4.6 },
];
const LINES = [2.4, 1.9, 2.6, 1.2, 2.2, 2.5, 1.6, 2.3, 1.0];
const CHIPS = ["Operational Transform", "WebSockets", "WCAG", "Web Workers"];

// Many cursors, one document, in real time.
export default function ZohoSet() {
  const cursors = useRef([]);
  const pulse = useRef(null);
  const chips = useRef([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    CURSORS.forEach((c, i) => {
      const m = cursors.current[i];
      if (m) m.position.set(Math.sin(t * c.fx + c.ph) * 2.3, Math.sin(t * c.fy + c.ph * 1.3) * 1.4, 0.15);
    });
    const p = (t % 3) / 3;
    if (pulse.current) {
      pulse.current.scale.setScalar(0.2 + p * 3);
      pulse.current.material.opacity = (1 - p) * 0.5;
    }
    chips.current.forEach((m, i) => {
      if (!m) return;
      const a = t * 0.35 + (i * Math.PI) / 2;
      m.position.set(Math.cos(a) * 4.6, 0.3 + Math.sin(a * 1.3) * 0.5 + i * 0.1, Math.sin(a) * 1.6 + 0.8);
    });
  });
  return (
    <group position={[X - 1.5, 2.6, -2.5]} rotation={[0, 0.75, 0]}>
      <mesh><boxGeometry args={[6, 4, 0.1]} /><meshStandardMaterial color="#1b1512" emissive="#f0a35c" emissiveIntensity={0.12} /></mesh>
      {LINES.map((w, i) => (
        <mesh key={i} position={[-2.6 + w / 2, 1.5 - i * 0.34, 0.07]}><boxGeometry args={[w, 0.1, 0.02]} /><meshBasicMaterial color="#8f827f" /></mesh>
      ))}
      {CURSORS.map((c, i) => (
        <mesh key={c.color} ref={(m) => { cursors.current[i] = m; }} rotation={[0, 0, Math.PI * 0.85]}>
          <coneGeometry args={[0.16, 0.45, 3]} /><Neon color={c.color} intensity={1.6} />
        </mesh>
      ))}
      <mesh ref={pulse} position={[0, 0, 0.1]}><ringGeometry args={[0.9, 1, 48]} /><meshBasicMaterial color="#f0a35c" transparent opacity={0.4} depthWrite={false} /></mesh>
      {CHIPS.map((c, i) => (
        <group key={c} ref={(m) => { chips.current[i] = m; }}>
          <Label text={c} position={[0, 0, 0]} scale={0.38} font="ui-monospace, monospace" color="#ffd9ad" size={90} />
        </group>
      ))}
      <Halo color="#f0a35c" scale={9} position={[0, 0, -0.5]} />
    </group>
  );
}

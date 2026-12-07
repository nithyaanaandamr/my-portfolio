import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import Label from "../Label";
import { Halo, Neon } from "./shared";
import { yearToX } from "../constants";

const X = yearToX(2022);
const PANES = [
  { x: -0.8, y: 0.6, color: "#e8706a" }, { x: 0.8, y: 0.6, color: "#f0a35c" },
  { x: -0.8, y: -0.6, color: "#5fd4e8" }, { x: 0.8, y: -0.6, color: "#b79cff" },
];
const LAYERS = ["View", "ViewModel", "Model"];

// A four-pane window (the AppX app) beside a three-layer stack (MVVM).
export default function InternSet() {
  const win = useRef(null);
  const bits = useRef([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (win.current) { win.current.rotation.y = Math.sin(t * 0.6) * 0.35; win.current.position.y = Math.sin(t) * 0.12; }
    bits.current.forEach((m, i) => {
      if (m) m.position.y = ((t * 0.7 + i * 0.5) % 1.8) - 0.1;
    });
  });
  return (
    <group position={[X, 0, -2.6]} rotation={[0, 0.75, 0]}>
      <group position={[1.8, 2.8, 0]}>
        <group ref={win}>
          {PANES.map((p) => (
            <mesh key={p.color} position={[p.x, p.y, 0]}><boxGeometry args={[1.5, 1.1, 0.14]} /><Neon color={p.color} intensity={0.9} /></mesh>
          ))}
        </group>
        <Halo color="#e8706a" scale={6} position={[0, 0, -0.4]} />
        <Label text="AppX" position={[0, -1.7, 0.6]} scale={0.5} font="ui-monospace, monospace" color="#ede6e4" size={90} />
      </group>
      <group position={[-2.6, 0, 0]}>
        {LAYERS.map((name, i) => (
          <group key={name} position={[0, 1.1 + i * 1.15, 0]}>
            <mesh><boxGeometry args={[2.8, 0.4, 1.6]} /><meshStandardMaterial color="#1e1713" emissive="#f0a35c" emissiveIntensity={0.35} transparent opacity={0.9} /></mesh>
            <Label text={name} position={[0, 0.55, 0.9]} scale={0.38} font="ui-monospace, monospace" color="#ffd9ad" size={90} />
          </group>
        ))}
        {[0, 1, 2].map((i) => (
          <mesh key={i} ref={(m) => { bits.current[i] = m; }} position={[-0.8 + i * 0.8, 1, 0.2]}><sphereGeometry args={[0.07, 8, 8]} /><meshBasicMaterial color="#ffd9ad" /></mesh>
        ))}
        <mesh position={[0, 0.05, 0]}><boxGeometry args={[3.2, 0.1, 2]} /><Neon color="#f0a35c" intensity={0.5} /></mesh>
      </group>
    </group>
  );
}

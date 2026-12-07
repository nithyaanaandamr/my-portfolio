import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import Label from "../Label";
import { Halo, Neon } from "./shared";
import Emblem from "./Emblem";
import gatewayLogo from "../../../../assets/logos/llm-gateway.svg";
import petLogo from "../../../../assets/logos/pet-slm.svg";
import { yearToX } from "../constants";

const X = yearToX(2028);
const CYAN = "#5fd4e8";
// Southern Cross: [x, y, size]
const CROSS = [[0, 3.2, 0.55], [0, -3.2, 0.65], [-2.5, 0.3, 0.45], [2.3, -0.3, 0.5], [-1, -1.3, 0.22]];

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
      <Emblem url={gatewayLogo} label="LLM Gateway, shipped" glow={CYAN} position={[4.3, 2.4, 0]} size={3.4} yaw={-0.7} />
      <Emblem url={petLogo} label="pet-slm, trained" glow={CYAN} position={[-0.4, 2.4, 0]} size={3.4} phase={1.3} yaw={-0.7} />
      <Gyro position={[-3.9, 0, 0]} />
      <SouthernCross position={[8, 19, -30]} />
    </group>
  );
}

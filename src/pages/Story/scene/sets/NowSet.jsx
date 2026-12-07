import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import Label from "../Label";
import { Halo, Neon, Pet } from "./shared";
import { yearToX } from "../constants";

const X = yearToX(2026);
const STREAM = 18;

// LLM Gateway: an arch that requests stream through.
function GatewayArch({ position }) {
  const dots = useRef([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    dots.current.forEach((m, i) => {
      if (!m) return;
      m.position.x = 5 - ((t * 2.2 + i * 0.8) % (STREAM * 0.8)) * 0.7;
      m.position.y = 0.9 + Math.sin(i * 1.9) * 0.45;
      m.position.z = Math.cos(i * 2.3) * 0.5;
    });
  });
  return (
    <group position={position}>
      <group rotation={[0, Math.PI / 2, 0]} position={[0, 0.1, 0]}>
        <mesh><torusGeometry args={[1.6, 0.12, 12, 40, Math.PI]} /><Neon color="#e8706a" /></mesh>
      </group>
      <group position={[0, 0.1, 0]}>
        {Array.from({ length: STREAM }, (_, i) => (
          <mesh key={i} ref={(m) => { dots.current[i] = m; }}><sphereGeometry args={[0.09, 8, 8]} /><meshBasicMaterial color="#ffd2cd" /></mesh>
        ))}
      </group>
      <Halo color="#e8706a" scale={5} position={[0, 1.2, 0]} />
      <Label text="LLM Gateway" position={[0, -0.5, 1]} scale={0.45} font="ui-monospace, monospace" color="#ede6e4" size={90} />
    </group>
  );
}

// ally-checker: a magnifier that ticks a box.
function AllyChecker({ position }) {
  const ref = useRef(null);
  useFrame((s) => { if (ref.current) ref.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.8) * 0.5; });
  return (
    <group position={position}>
      <group ref={ref} position={[0, 1.7, 0]}>
        <mesh><torusGeometry args={[0.9, 0.12, 12, 40]} /><Neon color="#7be0a8" /></mesh>
        <mesh position={[0.75, -0.95, 0]} rotation={[0, 0, Math.PI / 4]}><cylinderGeometry args={[0.1, 0.1, 1, 10]} /><Neon color="#7be0a8" /></mesh>
        <mesh position={[-0.2, -0.1, 0]} rotation={[0, 0, -Math.PI / 4]}><boxGeometry args={[0.14, 0.5, 0.1]} /><Neon color="#bdf3d6" /></mesh>
        <mesh position={[0.15, 0.1, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.14, 0.9, 0.1]} /><Neon color="#bdf3d6" /></mesh>
      </group>
      <Halo color="#7be0a8" scale={4} position={[0, 1.7, 0]} />
      <Label text="ally-checker" position={[0, -0.5, 1]} scale={0.45} font="ui-monospace, monospace" color="#ede6e4" size={90} />
    </group>
  );
}

// video-gen: a film frame with a play button.
function FilmFrame({ position }) {
  const ref = useRef(null);
  useFrame((s) => { if (ref.current) ref.current.position.y = 1.9 + Math.sin(s.clock.elapsedTime * 1.1) * 0.15; });
  return (
    <group position={position}>
      <group ref={ref}>
        <mesh><boxGeometry args={[2.4, 1.5, 0.1]} /><meshStandardMaterial color="#161212" emissive="#b79cff" emissiveIntensity={0.25} /></mesh>
        <mesh position={[0, 0, 0.08]} rotation={[0, 0, -Math.PI / 2]}><cylinderGeometry args={[0.38, 0.38, 0.1, 3]} /><Neon color="#b79cff" /></mesh>
        {Array.from({ length: 6 }, (_, i) => (
          <group key={i}>
            <mesh position={[-1.35, -0.6 + i * 0.24, 0]}><boxGeometry args={[0.12, 0.12, 0.08]} /><Neon color="#b79cff" /></mesh>
            <mesh position={[1.35, -0.6 + i * 0.24, 0]}><boxGeometry args={[0.12, 0.12, 0.08]} /><Neon color="#b79cff" /></mesh>
          </group>
        ))}
      </group>
      <Halo color="#b79cff" scale={4.5} position={[0, 1.9, 0]} />
      <Label text="video-gen · hobby" position={[0, -0.5, 1]} scale={0.45} font="ui-monospace, monospace" color="#ede6e4" size={90} />
    </group>
  );
}

export default function NowSet() {
  return (
    <group position={[X, 0, -3]}>
      <GatewayArch position={[3, 0, 0]} />
      <group position={[-0.1, 0, 0]}>
        <Pet position={[0, 0, 0]} />
        <Label text="pet-slm" position={[0, -0.5, 1]} scale={0.45} font="ui-monospace, monospace" color="#ede6e4" size={90} />
      </group>
      <AllyChecker position={[-3.2, 0, 0]} />
      <FilmFrame position={[-6.4, 0, 0]} />
    </group>
  );
}

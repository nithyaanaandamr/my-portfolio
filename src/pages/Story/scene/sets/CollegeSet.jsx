import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Label from "../Label";
import { Halo, Neon } from "./shared";
import { yearToX } from "../constants";

const X = yearToX(2019);
const N = 16; // voxel grid is N x N
const CYCLE = 11; // seconds for one "evolution"

// Pixel-art "N": two bars and a diagonal.
function targetAt(ix, iy) {
  if (iy < 2 || iy > 13) return 0;
  if (ix === 3 || ix === 4 || ix === 11 || ix === 12) return 1;
  const d = Math.round(3 + (13 - iy) * (9 / 11));
  return ix === d || ix === d + 1 ? 1 : 0;
}

// GARI: a noisy grid "evolves" toward a target picture, then restarts.
function EvolvingImage() {
  const mesh = useRef(null);
  const sim = useRef(null);
  useFrame((s) => {
    const m = mesh.current;
    if (!m) return;
    // Built on first frame (keeps randomness out of render).
    sim.current ??= {
      value: new Float32Array(N * N).map(() => Math.random()),
      dummy: new THREE.Object3D(),
      lo: new THREE.Color("#2a1d12"),
      hi: new THREE.Color("#ffb066"),
      color: new THREE.Color(),
      lastCycle: -1,
    };
    const state = sim.current;
    const cycle = Math.floor(s.clock.elapsedTime / CYCLE);
    if (cycle !== state.lastCycle) { state.value.forEach((_, i) => { state.value[i] = Math.random(); }); state.lastCycle = cycle; }
    const p = (s.clock.elapsedTime % CYCLE) / CYCLE;
    const noise = Math.pow(1 - Math.min(p * 1.15, 1), 2);
    for (let i = 0; i < N * N; i++) {
      const ix = i % N, iy = Math.floor(i / N);
      const target = targetAt(ix, iy);
      state.value[i] += (target - state.value[i]) * 0.04 + (Math.random() - 0.5) * 0.25 * noise;
      const v = THREE.MathUtils.clamp(state.value[i], 0, 1);
      state.dummy.position.set((ix - N / 2) * 0.3, (iy - N / 2) * 0.3, v * 0.1);
      state.dummy.scale.set(1, 1, 0.3 + v * 1.2);
      state.dummy.updateMatrix();
      m.setMatrixAt(i, state.dummy.matrix);
      m.setColorAt(i, state.color.copy(state.lo).lerp(state.hi, v));
    }
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor.needsUpdate = true;
  });
  return (
    <group position={[-1.5, 3.2, 0]} rotation={[0, 0.75, 0]}>
      <instancedMesh ref={mesh} args={[null, null, N * N]}>
        <boxGeometry args={[0.26, 0.26, 0.2]} />
        <meshStandardMaterial roughness={0.6} emissive="#ff9a4d" emissiveIntensity={0.35} />
      </instancedMesh>
      <Halo color="#f0a35c" scale={9} position={[0, 0, -0.6]} />
      <Label text="evolving an image" position={[0, -2.9, 0.6]} scale={0.45} font="ui-monospace, monospace" color="#ede6e4" size={90} />
    </group>
  );
}

// YOLO: a signal and cars; a green box tracks the lead car.
function TrafficCorner() {
  const lights = useRef([]);
  const cars = useRef([]);
  const box = useRef(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    const phase = Math.floor((t % 6) / 2); // 0 red, 1 green, 2 amber
    const order = [0, 2, 1];
    lights.current.forEach((m, i) => { if (m) m.material.emissiveIntensity = order[phase] === i ? 2 : 0.1; });
    cars.current.forEach((m, i) => { if (m) m.position.x = 5 - ((t * 1.6 + i * 4) % 10); });
    if (box.current && cars.current[0]) box.current.position.x = cars.current[0].position.x;
  });
  return (
    <group position={[3.2, 0, 0]} rotation={[0, 0.75, 0]}>
      <mesh position={[0, 1.4, 0]}><cylinderGeometry args={[0.07, 0.07, 2.8, 8]} /><meshStandardMaterial color="#3a2f2a" /></mesh>
      <mesh position={[0, 3.1, 0]}><boxGeometry args={[0.55, 1.5, 0.4]} /><meshStandardMaterial color="#1b1512" /></mesh>
      {["#ff4d4d", "#ffc24d", "#4dff88"].map((c, i) => (
        <mesh key={c} ref={(m) => { lights.current[i] = m; }} position={[0, 3.55 - i * 0.45, 0.22]}>
          <sphereGeometry args={[0.16, 12, 12]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.1} />
        </mesh>
      ))}
      {[0, 1].map((i) => (
        <mesh key={i} ref={(m) => { cars.current[i] = m; }} position={[0, 0.3, 1.6]}>
          <boxGeometry args={[1.3, 0.5, 0.7]} /><Neon color={i ? "#8f827f" : "#f0a35c"} intensity={0.4} />
        </mesh>
      ))}
      <mesh ref={box} position={[0, 0.45, 1.6]}><boxGeometry args={[1.6, 0.85, 1]} /><meshBasicMaterial color="#4dff88" wireframe /></mesh>
      <Label text="car 0.97" position={[0, 1.4, 1.6]} scale={0.32} font="ui-monospace, monospace" color="#4dff88" size={90} />
    </group>
  );
}

export default function CollegeSet() {
  return (
    <group position={[X - 1.5, 0, -3.2]}>
      <EvolvingImage />
      <TrafficCorner />
    </group>
  );
}

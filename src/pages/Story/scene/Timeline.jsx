import { useMemo } from "react";
import * as THREE from "three";
import { COLORS, MILESTONES, PRESENT_YEAR, UNITS_PER_YEAR, eraBlend, yearToX } from "./constants";
import Label from "./Label";

const FIRST = 2000; // ticks run far past either end so the line feels endless
const LAST = 2055;
const YEARS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);

// Ribbon on the ground, coloured by era along its length.
function Ribbon() {
  const geometry = useMemo(() => {
    const from = yearToX(FIRST), to = yearToX(LAST);
    const g = new THREE.PlaneGeometry(to - from, 0.5, 600, 1);
    g.rotateX(-Math.PI / 2);
    g.translate((from + to) / 2, 0.02, 0);
    const pos = g.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      eraBlend(pos.getX(i), COLORS, c).toArray(colors, i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, []);
  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial vertexColors toneMapped={false} />
    </mesh>
  );
}

// One ring per year; milestone years get a bigger, brighter gate.
function Gate({ year }) {
  const x = yearToX(year);
  const big = MILESTONES.includes(year);
  const era = year < PRESENT_YEAR ? "past" : year === PRESENT_YEAR ? "present" : "future";
  const unknown = year > 2028; // beyond the plan: fainter
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, big ? 4.2 : 3, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[big ? 7 : 4.5, big ? 0.1 : 0.03, 8, 72]} />
        <meshBasicMaterial color={COLORS[era]} transparent opacity={big ? 0.95 : unknown ? 0.18 : 0.35} toneMapped={false} />
      </mesh>
      {year > 2009 && year < 2036 && (big || year % 2 === 0) && (
        <Label
          text={String(year)} position={[0, big ? 1 : 0.6, 6]} scale={big ? 1.5 : 0.8}
          color={"#" + COLORS[era].getHexString()} opacity={big ? 0.85 : 0.3}
        />
      )}
    </group>
  );
}

export default function Timeline() {
  const gates = useMemo(() => YEARS.filter((y) => Math.abs(y - PRESENT_YEAR) < 30), []);
  return (
    <group>
      <Ribbon />
      <gridHelper args={[900, 450, "#3a2a28", "#1d1514"]} position={[yearToX((FIRST + LAST) / 2), 0, 0]} />
      {gates.map((y) => <Gate key={y} year={y} />)}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[UNITS_PER_YEAR * 0.45, 48]} />
        <meshBasicMaterial color={COLORS.present} transparent opacity={0.25} toneMapped={false} />
      </mesh>
    </group>
  );
}

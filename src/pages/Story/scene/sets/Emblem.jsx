import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Label from "../Label";
import { Halo } from "./shared";

// Loads a texture without suspending, so the scene shows up right away.
function useLogoTexture(url) {
  const [map, setMap] = useState(null);
  useEffect(() => {
    let tex;
    new THREE.TextureLoader().load(url, (t) => { tex = t; t.colorSpace = THREE.SRGBColorSpace; setMap(t); });
    return () => tex?.dispose();
  }, [url]);
  return map;
}

// A flat logo floating in the scene, with a glow and a caption.
// yaw turns it toward the camera: + when looking at the past, - when looking at the future.
export default function Emblem({ url, label, glow, position, size = 3.2, phase = 0, yaw = 0.7 }) {
  const map = useLogoTexture(url);
  const group = useRef(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime + phase;
    if (!group.current) return;
    group.current.position.y = Math.sin(t * 1.1) * 0.18;
    group.current.rotation.y = yaw + Math.sin(t * 0.6) * 0.18;
  });
  return (
    <group position={position}>
      <group ref={group}>
        {map && (
          <mesh renderOrder={1}>
            <planeGeometry args={[size, size]} />
            <meshBasicMaterial map={map} transparent toneMapped={false} side={THREE.DoubleSide} />
          </mesh>
        )}
      </group>
      <Halo color={glow} scale={size * 2.1} position={[0, 0, -0.4]} />
      <Label text={label} position={[0, -size / 2 - 0.5, 0.8]} scale={0.45} font="ui-monospace, monospace" color="#ede6e4" size={90} />
    </group>
  );
}

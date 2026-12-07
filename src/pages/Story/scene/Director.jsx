import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { BACKDROPS, POSES, eraBlend } from "./constants";

const ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const curveOf = (points) => new THREE.CatmullRomCurve3(points, false, "centripetal");
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Flies the camera between slide poses along a curve, and grades the sky by era.
export default function Director({ slideId }) {
  const get = useThree((s) => s.get);
  const size = useThree((s) => s.size);
  const rig = useRef({ pos: null, look: null, posCurve: null, lookCurve: null, t0: 0, dur: 1, fog: 70, ready: false });
  const tmp = useRef({ base: new THREE.Vector3(), look: new THREE.Vector3(), color: new THREE.Color() });

  // New slide: build a fresh path from wherever the camera is now.
  useEffect(() => {
    const r = rig.current;
    const pose = POSES[slideId];
    const { clock } = get();
    const startPos = r.pos ?? pose.pos.clone();
    const startLook = r.look ?? pose.look.clone();
    const via = pose.via ?? [];
    r.posCurve = curveOf([startPos.clone(), ...via.map((v) => v.pos.clone()), pose.pos.clone()]);
    r.lookCurve = curveOf([startLook.clone(), ...via.map((v) => v.look.clone()), pose.look.clone()]);
    r.dur = reducedMotion() || !r.ready ? 0.001 : THREE.MathUtils.clamp(r.posCurve.getLength() / 14, 2.8, 7);
    r.t0 = clock.elapsedTime;
    r.fog = pose.fog;
    r.ready = true;
  }, [slideId, get]);

  // Keep the scene clear of the text panel: shift the picture right (wide) or up (narrow).
  useEffect(() => {
    const { camera } = get();
    const { width: w, height: h } = size;
    const narrow = w / h < 0.9;
    camera.setViewOffset(w, h, narrow ? 0 : -w * 0.17, narrow ? h * 0.14 : 0, w, h);
    return () => camera.clearViewOffset();
  }, [size, get]);

  useFrame(({ camera, scene, clock, pointer }) => {
    const r = rig.current;
    const t = tmp.current;
    const u = ease(Math.min((clock.elapsedTime - r.t0) / r.dur, 1));
    r.posCurve.getPoint(u, t.base);
    r.lookCurve.getPoint(u, t.look);
    r.pos = (r.pos ?? new THREE.Vector3()).copy(t.base);
    r.look = (r.look ?? new THREE.Vector3()).copy(t.look);

    const s = clock.elapsedTime;
    camera.position.set(t.base.x + Math.sin(s * 0.3) * 0.25 + pointer.x * 0.6, t.base.y + Math.sin(s * 0.4) * 0.15 + pointer.y * 0.3, t.base.z);
    camera.lookAt(t.look);

    eraBlend(camera.position.x, BACKDROPS, t.color);
    scene.background.copy(t.color);
    scene.fog.color.copy(t.color);
    scene.fog.far += (r.fog - scene.fog.far) * 0.04;
  });
  return null;
}

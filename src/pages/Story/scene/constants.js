import * as THREE from "three";

// World layout: the timeline runs along the x axis. Past = -x, future = +x.
export const PRESENT_YEAR = 2026;
export const UNITS_PER_YEAR = 20;
export const yearToX = (year) => (year - PRESENT_YEAR) * UNITS_PER_YEAR;

export const MILESTONES = [2019, 2022, 2023, 2026, 2028];

// Era colours: amber past, coral present, cyan future.
export const COLORS = {
  past: new THREE.Color("#f0a35c"),
  present: new THREE.Color("#e8706a"),
  future: new THREE.Color("#5fd4e8"),
};
export const BACKDROPS = {
  past: new THREE.Color("#1c1107"),
  present: new THREE.Color("#140a0a"),
  future: new THREE.Color("#06151d"),
};

// Colour for a world x position, blended between eras.
export function eraBlend(x, table, out = new THREE.Color()) {
  const t = (a, b, v) => THREE.MathUtils.smoothstep(v, a, b);
  out.copy(table.past).lerp(table.present, t(-50, -6, x));
  return out.lerp(table.future, t(6, 50, x));
}

// Camera sits `dir`-ward behind the set (dir -1 = looking toward the past), 3/4 view.
// dx = where the set's visual centre is, relative to the year.
const look = (x, dir, dx = 0) => new THREE.Vector3(x + dx, 2.4, -2.5 + 0 * dir);
const cam = (x, dir, dx = 0) => new THREE.Vector3(x + dx - dir * 9, 3.2, 9.5);

// Camera pose per slide id. `via` = waypoints to fly through on the way in.
const at = (year, dir, dx, fog = 90) => ({
  pos: cam(yearToX(year), dir, dx), look: look(yearToX(year), dir, dx), fog,
});

export const POSES = {
  hello: { pos: new THREE.Vector3(30, 8, 20), look: new THREE.Vector3(-4, 3, -3), fog: 220 },
  now: at(2026, -1, -1.7),
  zoho: at(2023, -1, -1),
  intern: at(2022, -1, -0.8),
  college: at(2019, -1, -2),
  future: {
    ...at(2028, 1, 0),
    via: [{ pos: new THREE.Vector3(-6, 3.2, 0.5), look: new THREE.Vector3(14, 3, -0.5) }], // through the present gate
  },
  contact: { pos: new THREE.Vector3(-50, 40, 95), look: new THREE.Vector3(-50, -22, 0), fog: 500 },
};

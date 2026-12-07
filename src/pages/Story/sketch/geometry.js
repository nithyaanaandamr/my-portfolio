// Circle as a path, so it can draw itself like any other stroke.
export const circle = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

// Gear outline: `teeth` flat-topped teeth between radius r (root) and R (tip).
export function gear(cx, cy, r, R, teeth) {
  const step = (Math.PI * 2) / teeth;
  const pt = (radius, a) => `${(cx + radius * Math.cos(a)).toFixed(1)} ${(cy + radius * Math.sin(a)).toFixed(1)}`;
  const parts = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    parts.push(pt(r, a), pt(R, a + step * 0.15), pt(R, a + step * 0.45), pt(r, a + step * 0.6));
  }
  return `M${parts.join("L")}Z`;
}

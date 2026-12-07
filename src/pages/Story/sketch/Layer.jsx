// A sheet that moves `depth` times as fast as the camera.
// depth 1 = the drawings; > 1 = closer to the viewer (moves faster).
export default function Layer({ cam, depth, children }) {
  const transform = `translate3d(calc(var(--fx) - ${cam.x * depth}px), calc(var(--fy) - ${cam.y * depth}px), 0)`;
  return <div className="layer" style={{ transform }}>{children}</div>;
}

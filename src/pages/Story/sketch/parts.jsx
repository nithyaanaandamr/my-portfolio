import { SET_H, SET_W } from "./layout";

// Building blocks for the drawings. All decorative: the paper is aria-hidden.
// Positions are in set coordinates (SET_W x SET_H px).

// A slide's drawing, centred on its stop. Animations run only while active.
export function Set({ stop, active, children }) {
  return (
    <div className={`set${active ? " is-active" : ""}`} style={{ left: stop.x - SET_W / 2, top: stop.y - SET_H / 2 }}>
      {children}
    </div>
  );
}

// An SVG canvas. Without x/y it fills its parent (e.g. a frame).
// --k keeps strokes about the same width on screen whatever the viewBox scale.
export function Doodle({ x, y, w, h, vw = w, vh = h, r = 0, className = "", children }) {
  const placed = x !== undefined;
  const style = placed ? { left: x, top: y, width: w, height: h, rotate: `${r}deg`, "--k": vw / w } : undefined;
  return (
    <svg className={`doodle${placed ? " placed" : ""} ${className}`} viewBox={`0 0 ${vw} ${vh}`} style={style} aria-hidden="true">
      {children}
    </svg>
  );
}

// A stroke that draws itself. `d` = delay in seconds after the camera lands.
export function Ink({ path, tone = "ink", d = 0, bold = false }) {
  return <path className={`ink tone-${tone}${bold ? " bold" : ""}`} d={path} pathLength="1" style={{ "--d": `${d}s` }} />;
}

// A soft watercolour fill that fades in after the ink.
export function Wash({ path, tone = "coral", d = 0 }) {
  return <path className={`wash tone-${tone}`} d={path} style={{ "--d": `${d}s` }} />;
}

// Handwritten text inside an SVG.
export function Scribble({ x, y, size = 22, tone = "ink", anchor = "start", r = 0, d = 0, children }) {
  return (
    <text className={`scribble tone-${tone}`} x={x} y={y} fontSize={size} textAnchor={anchor}
      transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={{ "--d": `${d}s` }}>
      {children}
    </text>
  );
}

// Polaroid, sticky note or card that flies in. `i` orders the entrances.
export function Frame({ x, y, w, h, r = 0, i = 0, kind = "polaroid", tone, caption, tape = true, from = [0, -80], children }) {
  const style = {
    left: x, top: y, width: w, height: h,
    "--r": `${r}deg`, "--i": i, "--from-x": `${from[0]}px`, "--from-y": `${from[1]}px`,
  };
  return (
    <div className={`frame frame-${kind}${tone ? ` tone-${tone}` : ""}`} style={style}>
      {tape && <span className="tape" />}
      <div className="frame-body">{children}</div>
      {caption && <span className="frame-caption">{caption}</span>}
    </div>
  );
}

// Handwritten note on the paper, written left to right.
export function Note({ x, y, r = 0, i = 0, size = 26, tone = "ink", className = "", children }) {
  return (
    <span className={`note tone-${tone} ${className}`} style={{ left: x, top: y, rotate: `${r}deg`, fontSize: size, "--i": i }}>
      {children}
    </span>
  );
}

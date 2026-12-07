import { useEffect, useRef, useState } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Counts from the last shown year to `year`, like a time machine dial.
export default function YearCounter({ year, prefix = "", suffix = "" }) {
  const [shown, setShown] = useState(year);
  const current = useRef(year);

  useEffect(() => {
    const from = current.current;
    const duration = reduced() ? 0 : 700;
    const t0 = performance.now();
    let raf;
    const tick = (now) => {
      const p = duration ? Math.min(Math.max((now - t0) / duration, 0), 1) : 1;
      current.current = Math.round(from + (year - from) * p);
      setShown(current.current);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [year]);

  return (
    <span className="year" aria-hidden="true">
      {prefix} {shown}{suffix && <>,<small>{suffix}</small></>}
    </span>
  );
}

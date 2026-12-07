import { useCallback, useEffect, useRef, useState } from "react";
import { SLIDES } from "../../data/story";
import Slide from "./Slide";
import YearCounter from "./YearCounter";
import "./story.css";

const last = SLIDES.length - 1;
const clamp = (n) => Math.max(0, Math.min(last, n));
const KEY_ACTIONS = {
  ArrowRight: (i) => i + 1, ArrowDown: (i) => i + 1, PageDown: (i) => i + 1,
  ArrowLeft: (i) => i - 1, ArrowUp: (i) => i - 1, PageUp: (i) => i - 1,
  Home: () => 0, End: () => last,
};

export default function Story() {
  const [index, setIndex] = useState(0);
  const headingRef = useRef(null);
  const moved = useRef(false);
  const slide = SLIDES[index];

  const go = useCallback((n) => { moved.current = true; setIndex(clamp(n)); }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "r") { window.location.hash = "#/resume"; return; }
      const action = KEY_ACTIONS[e.key];
      if (!action) return;
      e.preventDefault();
      setIndex((i) => { moved.current = true; return clamp(action(i)); });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Move focus to the new heading so screen readers announce it (not on first load).
  useEffect(() => { if (moved.current) headingRef.current?.focus({ preventScroll: true }); }, [index]);

  return (
    <div className="story">
      <header className="topbar">
        <span className="brand">N.R</span>
        <a href="#/resume">Resume</a>
      </header>

      <main className="stage">
        <YearCounter year={slide.year} prefix={slide.prefix} />
        <Slide key={slide.id} slide={slide} headingRef={headingRef} />
      </main>

      <nav className="rail" aria-label="Story navigation">
        <button className="btn" onClick={() => go(index - 1)} disabled={index === 0}>← Back</button>
        <ol className="stops">
          {SLIDES.map((s, i) => (
            <li key={s.id}>
              <button className="stop" onClick={() => go(i)} aria-current={i === index ? "step" : undefined}>
                <span className="dot" aria-hidden="true" />
                <span className="stop-label">{s.rail}</span>
              </button>
            </li>
          ))}
        </ol>
        <button className="btn primary" onClick={() => go(index + 1)} disabled={index === last}>Next →</button>
      </nav>

      <p className="sr-only" aria-live="polite">Slide {index + 1} of {SLIDES.length}: {slide.title}</p>
    </div>
  );
}

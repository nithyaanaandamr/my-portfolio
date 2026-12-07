import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { SLIDES } from "../../data/story";
import { useAmbient } from "../../hooks/useAmbient";
import { useAutoplay } from "../../hooks/useAutoplay";
import Slide from "./Slide";
import YearCounter from "./YearCounter";
import "./story.css";

const Scene = lazy(() => import("./scene/Scene")); // three.js loads only for the story

const last = SLIDES.length - 1;
const clamp = (n) => Math.max(0, Math.min(last, n));
const KEY_ACTIONS = {
  ArrowRight: (i) => i + 1, ArrowDown: (i) => i + 1, PageDown: (i) => i + 1,
  ArrowLeft: (i) => i - 1, ArrowUp: (i) => i - 1, PageUp: (i) => i - 1,
  Home: () => 0, End: () => last,
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// Longer slides stay longer: roughly 2s per card.
const dwellFor = (slide) => (slide.kind === "intro" ? 7000 : 8000 + 2200 * (slide.items?.length ?? 0));

function hasWebGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

// Deep link: #/?slide=future
function initialIndex() {
  const id = window.location.hash.match(/slide=(\w+)/)?.[1];
  return Math.max(0, SLIDES.findIndex((s) => s.id === id));
}

// If the 3D scene crashes, fall back to the plain backdrop instead of a blank page.
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.error("3D scene failed:", error); }
  render() { return this.state.failed ? <div className="scene-fallback" /> : this.props.children; }
}

export default function Story() {
  const [index, setIndex] = useState(initialIndex);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [music, setMusic] = useState(false);
  const [webgl] = useState(hasWebGL);
  const headingRef = useRef(null);
  const moved = useRef(false);
  const slide = SLIDES[index];

  const go = useCallback((n) => { moved.current = true; setIndex(clamp(n)); }, []);
  const advance = useCallback(() => {
    if (index >= last) setPlaying(false);
    else setIndex(index + 1);
  }, [index]);
  const stopAutoplay = useCallback(() => setPlaying(false), []);
  const togglePlay = () => {
    if (!playing && index === last) setIndex(0);
    setPlaying((p) => !p);
  };

  useAutoplay({ playing, dwellMs: dwellFor(slide), index, onAdvance: advance, onInteract: stopAutoplay });
  useAmbient(music, slide.era);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "r") { window.location.hash = "#/resume"; return; }
      const action = KEY_ACTIONS[e.key];
      if (!action) return;
      e.preventDefault();
      moved.current = true;
      setIndex((i) => clamp(action(i)));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // After the viewer navigates, move focus to the new heading so screen readers announce it.
  useEffect(() => { if (moved.current) headingRef.current?.focus({ preventScroll: true }); }, [index]);

  return (
    <div className="story">
      <div className="scene-layer" aria-hidden="true">
        {webgl ? (
          <SceneBoundary>
            <Suspense fallback={<div className="scene-fallback" />}><Scene slideId={slide.id} /></Suspense>
          </SceneBoundary>
        ) : <div className="scene-fallback" />}
      </div>
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="bar bar-top" aria-hidden="true" />
      <div className="bar bar-bottom" aria-hidden="true" />

      <header className="topbar">
        <span className="brand">N.R</span>
        <a href="#/resume">Resume</a>
      </header>

      <main className={`stage stage-${slide.kind}`}>
        <YearCounter year={slide.year} prefix={slide.prefix} />
        <div className="panel">
          <Slide key={slide.id} slide={slide} headingRef={headingRef} />
        </div>
      </main>

      {playing && <div className="progress" key={index} style={{ animationDuration: `${dwellFor(slide)}ms` }} aria-hidden="true" />}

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
        <div className="rail-end">
          <button className="btn" data-keep-playing onClick={togglePlay} aria-pressed={playing}>{playing ? "❚❚ Pause" : "▶ Play"}</button>
          <button className="btn" data-keep-playing onClick={() => setMusic((m) => !m)} aria-pressed={music}>{music ? "♪ Music on" : "♪ Music off"}</button>
          <button className="btn primary" onClick={() => go(index + 1)} disabled={index === last}>Next →</button>
        </div>
      </nav>

      <p className="sr-only" aria-live="polite">Slide {index + 1} of {SLIDES.length}: {slide.title}</p>
    </div>
  );
}

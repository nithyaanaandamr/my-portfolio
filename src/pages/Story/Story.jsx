import { useCallback, useEffect, useRef, useState } from "react";
import "@fontsource/caveat/latin-500.css";
import "@fontsource/caveat/latin-700.css";
import { SLIDES } from "../../data/story";
import { LAST_SLIDE_KEY } from "../../hooks/lastSlide";
import { useAmbient } from "../../hooks/useAmbient";
import { useAutoplay } from "../../hooks/useAutoplay";
import Sketchbook from "./sketch/Sketchbook";
import Slide from "./Slide";
import Rail from "./Rail";
import YearCounter from "./YearCounter";
import "./story.css";

const last = SLIDES.length - 1;
const clamp = (n) => Math.max(0, Math.min(last, n));
const KEY_ACTIONS = {
  ArrowRight: (i) => i + 1, ArrowDown: (i) => i + 1, PageDown: (i) => i + 1,
  ArrowLeft: (i) => i - 1, ArrowUp: (i) => i - 1, PageUp: (i) => i - 1,
  Home: () => 0, End: () => last,
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// Longer slides stay longer: roughly 2s per card.
const dwellFor = (slide) => (slide.kind === "intro" ? 8000 : 8000 + 2200 * (slide.items?.length ?? 0));

// Deep link: #/?slide=future
function initialIndex() {
  const id = window.location.hash.match(/slide=(\w+)/)?.[1];
  return Math.max(0, SLIDES.findIndex((s) => s.id === id));
}

export default function Story() {
  const [index, setIndex] = useState(initialIndex);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [music, setMusic] = useState(false);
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

  // Keep the URL on the current slide so the resume's back link and the browser's Back return here.
  useEffect(() => {
    window.history.replaceState(null, "", `#/?slide=${slide.id}`);
    sessionStorage.setItem(LAST_SLIDE_KEY, slide.id);
  }, [slide.id]);

  // After the viewer navigates, move focus to the new heading so screen readers announce it.
  useEffect(() => { if (moved.current) headingRef.current?.focus({ preventScroll: true }); }, [index]);

  return (
    <div className="story">
      <Sketchbook index={index} />

      <header className="topbar">
        <span className="brand">N.R</span>
        <a className="topbar-link" href="#/resume">Resume</a>
      </header>

      <main className={`stage stage-${slide.kind}`}>
        <div className="panel-wrap">
          {slide.year && <YearCounter year={slide.year} prefix={slide.prefix} suffix={slide.suffix} />}
          <div className="panel">
            <Slide key={slide.id} slide={slide} headingRef={headingRef} />
          </div>
        </div>
      </main>

      {playing && <div className="progress" key={index} style={{ animationDuration: `${dwellFor(slide)}ms` }} aria-hidden="true" />}

      <Rail index={index} onGo={go} playing={playing} onTogglePlay={togglePlay} music={music} onToggleMusic={() => setMusic((m) => !m)} />

      <p className="sr-only" aria-live="polite">Slide {index + 1} of {SLIDES.length}: {slide.title}</p>
    </div>
  );
}

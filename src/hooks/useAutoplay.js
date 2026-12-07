import { useEffect } from "react";

// Calls onAdvance after `dwellMs` while playing. Any user input stops autoplay.
// Elements with data-keep-playing (e.g. the play button) don't count as input.
export function useAutoplay({ playing, dwellMs, index, onAdvance, onInteract }) {
  useEffect(() => {
    if (!playing) return undefined;
    const id = setTimeout(onAdvance, dwellMs);
    return () => clearTimeout(id);
  }, [playing, dwellMs, index, onAdvance]);

  useEffect(() => {
    const handler = (e) => {
      if (e.target instanceof Element && e.target.closest("[data-keep-playing]")) return;
      onInteract();
    };
    const events = ["pointerdown", "keydown", "wheel", "touchstart"];
    events.forEach((n) => window.addEventListener(n, handler, { passive: true }));
    return () => events.forEach((n) => window.removeEventListener(n, handler));
  }, [onInteract]);
}

import { useEffect, useRef } from "react";
import { createAmbient } from "../audio/ambient";

// Plays generated music while `on` is true; mood follows the era.
export function useAmbient(on, mood) {
  const player = useRef(null);

  useEffect(() => {
    if (!on) return undefined;
    const p = createAmbient();
    p.resume();
    player.current = p;
    return () => { p.stop(); player.current = null; };
  }, [on]);

  useEffect(() => { player.current?.setMood(mood); }, [mood, on]);
}

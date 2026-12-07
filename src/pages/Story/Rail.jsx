import { SECTIONS, SLIDES } from "../../data/story";

const last = SLIDES.length - 1;

const CHAPTERS = SECTIONS.map((sec) => ({
  ...sec,
  stops: SLIDES.map((s, i) => ({ ...s, i })).filter((s) => s.section === sec.id),
}));

// Bottom bar: back/next, the stops grouped by chapter, play and music toggles.
export default function Rail({ index, onGo, playing, onTogglePlay, music, onToggleMusic }) {
  return (
    <nav className="rail" aria-label="Story navigation">
      <button className="btn" onClick={() => onGo(index - 1)} disabled={index === 0}>← Back</button>
      <ol className="chapters">
        {CHAPTERS.map((ch) => (
          <li key={ch.id} className="chapter-group">
            <span className="chapter-label">{ch.label}</span>
            <ol className="stops">
              {ch.stops.map((s) => (
                <li key={s.id}>
                  <button className="stop" onClick={() => onGo(s.i)} aria-current={s.i === index ? "step" : undefined} aria-label={s.rail}>
                    <span className="dot" aria-hidden="true" />
                    <span className="stop-label" aria-hidden="true">{s.rail}</span>
                  </button>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
      <div className="rail-end">
        <button className="btn" data-keep-playing onClick={onTogglePlay}>
          <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span> {playing ? "Pause" : "Play"}
        </button>
        <button className="btn" data-keep-playing onClick={onToggleMusic} aria-pressed={music}>
          <span aria-hidden="true">♪</span> Music
        </button>
        <button className="btn primary" onClick={() => onGo(index + 1)} disabled={index === last}>Next →</button>
      </div>
    </nav>
  );
}

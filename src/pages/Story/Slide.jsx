import { PROFILE } from "../../data/profile";

function Card({ item }) {
  return (
    <li className="card">
      <div className="card-head">
        {item.logo && <img className="card-logo" src={item.logo} alt="" width="36" height="36" />}
        <h3>{item.link ? <a href={item.link} target="_blank" rel="noreferrer">{item.title}</a> : item.title}</h3>
        {item.badge && <span className="badge">{item.badge}</span>}
      </div>
      <p>{item.text}</p>
      {item.tags && (
        <ul className="tags" aria-label="Technologies">
          {item.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      )}
    </li>
  );
}

function Route({ stops }) {
  return (
    <ol className="route" aria-label="Places, in order">
      {stops.map((s) => (
        <li key={s.id}>{s.place}{s.note && <span className="route-note"> ({s.note})</span>}</li>
      ))}
    </ol>
  );
}

function ContactLinks() {
  return (
    <ul className="contact">
      <li><a className="btn primary" href="#/resume">One-page resume</a></li>
      <li><a className="btn" href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
      <li><a className="btn" href={PROFILE.links.github} target="_blank" rel="noreferrer">GitHub</a></li>
      <li><a className="btn" href={`mailto:${PROFILE.email}`}>Email</a></li>
    </ul>
  );
}

export default function Slide({ slide, headingRef }) {
  return (
    <section className={`slide slide-${slide.kind}`} aria-labelledby="slide-title">
      <p className="kicker">{slide.kicker}</p>
      <h1 id="slide-title" tabIndex={-1} ref={headingRef}>{slide.title}</h1>
      <p className="lede">{slide.lede}</p>
      {slide.route && <Route stops={slide.route} />}
      {slide.items && <ul className="cards">{slide.items.map((it) => <Card key={it.title} item={it} />)}</ul>}
      {slide.aside && <p className="aside">{slide.aside}</p>}
      {slide.kind === "outro" && <ContactLinks />}
      {slide.kind === "intro" && <p className="hint">Press <kbd>→</kbd> to start. <kbd>R</kbd> jumps to the resume.</p>}
    </section>
  );
}

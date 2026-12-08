import { PROFILE, SKILLS, EXPERIENCE, PROJECTS, EARLIER_PROJECTS, EDUCATION } from "../../data/profile";
import { LAST_SLIDE_KEY } from "../../hooks/lastSlide";
import "./resume.css";

const strip = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function Section({ title, children }) {
  return (
    <section className="r-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Entry({ left, right, children }) {
  return (
    <div className="r-entry">
      <div className="r-row"><strong>{left}</strong><span>{right}</span></div>
      {children}
    </div>
  );
}

// Back link returns to the slide the viewer left (see PITFALLS.md: story position).
const storyHref = () => {
  const id = sessionStorage.getItem(LAST_SLIDE_KEY);
  return id ? `#/?slide=${id}` : "#/";
};

export default function Resume() {
  const { links } = PROFILE;
  return (
    <div className="resume-wrap">
      <div className="toolbar no-print">
        <a className="btn" href={storyHref()}>← Back to the story</a>
        <button className="btn primary" onClick={() => window.print()}>Download PDF</button>
      </div>

      <main className="resume">
        <header className="r-header">
          <h1>{PROFILE.name}</h1>
          <p className="r-title">{PROFILE.title} · {PROFILE.headline}</p>
          <p className="r-contact">
            {PROFILE.phone} · <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> · {PROFILE.location}
          </p>
          <p className="r-contact">
            <a href={links.linkedin}>LinkedIn</a> · <a href={links.github}>{strip(links.github)}</a> · <a href={links.portfolio}>{strip(links.portfolio)}</a>
          </p>
        </header>

        <Section title="Skills">
          <dl className="r-skills">
            {SKILLS.map((g) => (
              <div key={g.label}><dt>{g.label}</dt><dd>{g.items.join(", ")}</dd></div>
            ))}
          </dl>
        </Section>

        <Section title="Experience">
          {EXPERIENCE.map((e) => (
            <Entry key={e.role + e.period} left={`${e.role}, ${e.company}`} right={e.period}>
              <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </Entry>
          ))}
        </Section>

        <Section title="Projects">
          {PROJECTS.map((p) => (
            <Entry key={p.name} left={p.link ? <a href={p.link}>{p.name}</a> : p.name} right={p.status}>
              <p className="r-text"><em>{p.stack}.</em> {p.summary}</p>
            </Entry>
          ))}
          <p className="r-text"><strong>Earlier:</strong> {EARLIER_PROJECTS.map((p) => `${p.name} (${p.stack})`).join("; ")}.</p>
        </Section>

        <Section title="Education">
          <Entry left={`${EDUCATION.degree}, ${EDUCATION.school}`} right={EDUCATION.period}>
            <p className="r-text">{EDUCATION.detail}</p>
          </Entry>
        </Section>
      </main>
    </div>
  );
}

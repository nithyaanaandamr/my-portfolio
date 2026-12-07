import { PROFILE } from "./profile";
import { PERSONAL } from "./personal";
import gatewayLogo from "../assets/logos/llm-gateway.svg";
import petLogo from "../assets/logos/pet-slm.svg";
import allyLogo from "../assets/logos/ally-checker.svg";
import videoLogo from "../assets/logos/video-gen.svg";

// Chapters shown on the rail and as titles on the paper.
export const SECTIONS = [
  { id: "me", label: "About me" },
  { id: "work", label: "My work" },
  { id: "chat", label: "Let's chat" },
];

// Order = the journey: about me -> work (now -> past -> future) -> contact.
// kind: "intro" | "era" | "outro". era: mood for the music.
// year (optional) drives the year counter.
export const SLIDES = [
  {
    id: "hello", section: "me", era: "personal", kind: "intro", rail: "Hello",
    kicker: "A sketchbook story",
    title: "Hi, I'm Nithyaanaandam.",
    lede: "I build editors, real-time collaboration and accessible web apps, and lately AI tooling. First, a little about me. Then my work, from today back to where it began. Then, let's chat.",
  },
  {
    id: "travels", section: "me", era: "personal", kind: "era", rail: "Travels",
    kicker: "About me · On the move",
    title: "I've travelled quite a bit",
    lede: "A loop that ends where it began.",
    route: PERSONAL.route,
  },
  {
    id: "interests", section: "me", era: "personal", kind: "era", rail: "Interests",
    kicker: "About me · Off the clock",
    title: "Away from the keyboard",
    lede: "A good book, a dance floor and a pencil.",
    items: PERSONAL.interests,
  },
  {
    id: "values", section: "me", era: "personal", kind: "era", rail: "Values",
    kicker: "About me · Values",
    title: "What I care about",
    lede: "Four ideas that show up in my work, too.",
    items: PERSONAL.values,
  },
  {
    id: "jack", section: "me", era: "personal", kind: "era", rail: "In short",
    kicker: "About me · In short",
    title: "In short, I'm a jack of all trades",
    lede: "Code, travel, books, dance, sketches. All four suits, one card.",
  },
  {
    id: "now", section: "work", era: "present", kind: "era", year: 2026, rail: "Now",
    kicker: "Now · 2026",
    title: "Building in the open",
    lede: "Alongside work, I'm building towards one idea: AI you can run, trust and let everyone use. Plus creative endeavors.",
    items: [
      { title: "LLM Gateway", logo: gatewayLogo, badge: "Phase 0 · foundations", tags: ["TypeScript", "Fastify", "Redis", "Postgres"], link: "https://github.com/nithyaanaandamr/LLM_Gateway",
        text: "A proxy between an app and an LLM provider. Keys, cost tracking, rate limits, budget caps, a dashboard. Fast path on Redis; logging on a queue." },
      { title: "pet-slm", logo: petLogo, badge: "Scaffold · private", tags: ["Python", "Distillation"],
        text: "A small language model that behaves like a pet. A big teacher model writes the lessons; a small student learns them. Aims to run on an 8 GB laptop." },
      { title: "ally-checker", logo: allyLogo, badge: "Early · private", tags: ["Accessibility", "Cross-platform"],
        text: "A cross-platform accessibility testing app. Just getting started." },
      { title: "video-gen", logo: videoLogo, badge: "Hobby · private", tags: ["Python", "Qwen3", "FLUX.2 Klein", "LTX-Video"],
        text: "A local pipeline that turns a written story into a storyboard and animated preview. A human reviews each stage." },
      { title: "This portfolio", badge: "Live", tags: ["React", "Vite", "Keyboard-friendly"], link: PROFILE.links.github,
        text: "You're inside it. Two views: this story, and a one-page resume." },
    ],
  },
  {
    id: "zoho", section: "work", era: "past", kind: "era", year: 2023, rail: "Zoho",
    kicker: "2023 – today · Zoho Corporation",
    title: "Member Technical Staff (SDE 2)",
    lede: "Front-end engineering on a large web application, close to the hard part: many people editing together, in real time.",
    items: [
      { title: "Real-time collaboration", tags: ["Operational Transform", "Protobuf", "WebSockets", "Web Workers"],
        text: "Features that keep every person's screen in agreement while they type at once." },
      { title: "Accessibility", tags: ["WCAG 2.0"],
        text: "Making sure the apps work for everyone, including keyboard and screen reader users." },
      { title: "Product integrations", tags: ["Zoho ecosystem"],
        text: "Connecting the app with other products across the company." },
      { title: "Developer tooling", tags: ["AI-assisted development"],
        text: "Copy watchers and a productivity web interface the team uses daily." },
    ],
  },
  {
    id: "intern", section: "work", era: "past", kind: "era", year: 2022, rail: "Intern",
    kicker: "Oct 2022 – May 2023 · Project Trainee, Zoho",
    title: "One person, one Windows app",
    lede: "My first real product. I built a social-forum style app on my own: post, comment, react.",
    items: [
      { title: "What I built", tags: ["C#", "XAML", "SQLite", "AppX"], text: "A Windows AppX application, end to end." },
      { title: "How I built it", tags: ["MVVM", "Clean Architecture", "SOLID"], text: "Structure first, so the app stays easy to change." },
    ],
  },
  {
    id: "college", section: "work", era: "past", kind: "era", year: 2019, rail: "College",
    kicker: "2019 – 2023 · B.E. Computer Science, Anna University",
    title: "Where it started",
    lede: "CGPA 9.3/10, First Class with Distinction. Two projects where I first met AI.",
    items: [
      { title: "Image regeneration", tags: ["Python", "GARI", "Genetic algorithm"],
        text: "Rebuilt low-quality images, then compared which image types the algorithm handles best." },
      { title: "Smart traffic signals", tags: ["Python", "YOLO", "Deep learning"],
        text: "Took snapshots of traffic video, spotted vehicles, and switched signals to match." },
    ],
  },
  {
    id: "future", section: "work", era: "future", kind: "era", year: 2027, prefix: "→", suffix: "and beyond!", rail: "Next",
    kicker: "Next",
    title: "Where I'm headed",
    lede: "Sailing the high seas with just enough checkpoints!",
    items: [
      { title: "Ship LLM Gateway", text: "From foundations to a deployed product people can point their apps at." },
      { title: "Small models with personality", text: "Train, test and run pet-slm on an ordinary laptop." },
      { title: "Accessibility by default", text: "Grow ally-checker into tooling that catches problems before users do." },
      { title: "Publish my own book", text: "A creative goal to sit alongside the technical ones." },
      { title: "A new chapter in Australia?", text: `${PROFILE.workRights}. (Extensible if luck favours ;p)` },
    ],
  },
  {
    id: "contact", section: "chat", era: "future", kind: "outro", rail: "Chat",
    kicker: "The end (for now)",
    title: "Let's chat.",
    lede: "Thanks for reading. The formal version of this story fits on one page.",
  },
];

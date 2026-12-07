// Single source of truth for the story and the resume.
export const PROFILE = {
  name: "Nithyaanaandam R",
  title: "SDE 2 (Member Technical Staff)",
  headline: "Frontend engineer · Real-time collaboration · Accessibility · AI tooling",
  phone: "+91 7550279496",
  email: "sainithyaanaandamr@gmail.com",
  location: "Chennai, India",
  workRights: "Australian working visa, valid until 2028",
  links: {
    linkedin: "https://www.linkedin.com/in/nithyaanaandam-radhakrishnan-153aa4228/",
    github: "https://github.com/nithyaanaandamr/my-portfolio",
    portfolio: "https://nithyaanaandamr.github.io/my-portfolio/",
  },
};

export const SKILLS = [
  { label: "Languages", items: ["JavaScript", "C#", "C++", "C", "Python", "Java", "SQL", "HTML5", "CSS3"] },
  { label: "Web", items: ["React", "Node.js", "Web Workers", "WebSockets", "Protobuf", "Operational Transform", "WCAG 2.0"] },
  { label: "Architecture", items: ["MVVM", "Clean Architecture", "SOLID", "Agile"] },
  { label: "Tools", items: ["Git", "SQLite", "AI-assisted development"] },
  { label: "Now building with", items: ["Fastify", "Postgres", "Redis", "BullMQ", "Model distillation"] },
];

export const EXPERIENCE = [
  {
    role: "Member Technical Staff (SDE 2)",
    company: "Zoho Corporation, Chennai",
    period: "June 2023 – Present",
    points: [
      "Build front-end features for a large web application using Web Workers, WebSockets and integrations with other Zoho products.",
      "Work on real-time collaboration built on Operational Transform and Protobuf.",
      "Keep the web apps accessible and aligned with WCAG guidelines.",
      "Built internal developer tools (copy watchers, a productivity web interface) using AI-assisted development, used daily by the team.",
    ],
  },
  {
    role: "Project Trainee (Intern)",
    company: "Zoho Corporation, Chennai",
    period: "Oct 2022 – May 2023",
    points: [
      "Solely built a Windows AppX social-forum app (post, comment, react) in C#, XAML and SQLite.",
      "Applied MVVM and Clean Architecture, following SOLID principles.",
    ],
  },
];

export const PROJECTS = [
  {
    name: "LLM Gateway",
    status: "In progress",
    stack: "TypeScript, Fastify, Postgres, Redis, BullMQ, React",
    summary:
      "Proxy between an app and an LLM provider: API key management, usage and cost tracking, rate limits, budget caps and a dashboard. Hot path on Redis; logging and rollups on a queue.",
    link: "https://github.com/nithyaanaandamr/LLM_Gateway",
  },
  {
    name: "pet-slm",
    status: "In progress",
    stack: "Python, distillation",
    summary:
      "Small language model that behaves like a pet. A large teacher model writes training data and a small student learns from it. Target: runs on an 8 GB machine.",
    link: null,
  },
  {
    name: "ally-checker",
    status: "Early stage",
    stack: "Accessibility testing",
    summary: "Cross-platform accessibility testing application.",
    link: null,
  },
];

export const HOBBIES = [
  {
    name: "video-gen",
    stack: "Python, Qwen3, FLUX.2 Klein, LTX-Video, ComfyUI",
    summary:
      "Local pipeline that turns a written story into a storyboard and animated preview, with a human review step at each stage. Two short films produced end to end.",
  },
];

export const EARLIER_PROJECTS = [
  { name: "Image regeneration with a genetic algorithm", stack: "Python, GARI", summary: "Rebuilt low-quality images and compared which image types the algorithm handles best." },
  { name: "Smart traffic management with deep learning", stack: "Python, YOLO", summary: "Switched traffic signals from object detection on video snapshots." },
];

export const EDUCATION = {
  degree: "B.E. Computer Science & Engineering",
  school: "Anna University, Chennai",
  period: "2019 – 2023",
  detail: "CGPA 9.3/10 · First Class with Distinction",
};

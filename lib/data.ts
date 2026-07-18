export const contact = {
  email: "keerthanae0403@gmail.com",
  linkedin: "https://www.linkedin.com/in/keerthana-e-a3055a1b5/",
  github: "https://github.com/keerthana0403",
};

export const roles = [
  "frontend interfaces.",
  "React applications.",
  "MERN stack apps.",
  "scalable UI systems.",
];

export const experience = [
  {
    period: "2023 — Present",
    role: "Independent Frontend Developer",
    org: "Self-directed product work",
    points: [
      "Designed and shipped multiple production-grade applications end to end — architecture, data modeling, deployment.",
      "Deepened expertise in Next.js, TypeScript, and full-stack integration with AI APIs.",
    ],
  },
  {
    period: "Dec 2021 — Dec 2023",
    role: "Frontend Software Engineer",
    org: "Capgemini Technology Services India Limited",
    points: [
      "Built enterprise pricing and negotiation workflows in React, TypeScript, and Redux Saga.",
      "Improved Lighthouse performance score from 60 to 85+, cutting page load time by 30%.",
    ],
  },
];

export const projects = [
  {
    name: "HireScope",
    featured: true,
    tags: ["Next.js 15", "Prisma", "Neon Postgres", "Gemini API", "Auth.js"],
    description:
      "An AI-powered job application tracker: Kanban pipeline, resume-to-JD match scoring, an analytics dashboard, and AI-generated follow-up emails. Built solo from schema design to deployment, and live on Vercel.",
    link: "https://hirescope-tau.vercel.app/",
  },
  {
    name: "NetflixGPT",
    featured: false,
    tags: ["React", "Redux Toolkit", "Firebase", "OpenAI API"],
    description:
      "A Netflix-style browsing UI with GPT-powered search, backed by Firebase auth and the TMDB API for live catalog data.",
    link: "https://netflix-gpt-five-phi.vercel.app/",
  },
  {
    name: "Expenso",
    featured: false,
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    description:
      "A full-stack expense tracker with JWT-secured auth and a MongoDB aggregation pipeline for spend analytics.",
    link: "https://mern-expense-tracker-five.vercel.app/",
  },
];

export const skillGroups = [
  {
    category: "Core",
    items: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 88 },
      { name: "Redux / Redux Saga", level: 85 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js / Express", level: 80 },
      { name: "MongoDB", level: 78 },
      { name: "Prisma / PostgreSQL", level: 75 },
    ],
  },
  {
    category: "Platform",
    items: [
      { name: "Auth.js / JWT", level: 80 },
      { name: "Vercel / CI", level: 82 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    category: "AI Integration",
    items: [
      { name: "Gemini API", level: 78 },
      { name: "OpenAI API", level: 75 },
    ],
  },
];

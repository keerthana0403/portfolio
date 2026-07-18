# Keerthana — Portfolio

Personal portfolio site built to showcase my frontend engineering work.

**Live site:** [portfolio-site](https://portfolio-opal-theta-31.vercel.app/)

## Stack

- [Next.js 15](https://nextjs.org/) — App Router
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- Deployed on [Vercel](https://vercel.com/)

## Features

- Fully responsive, dark-themed design system built from scratch (no UI library)
- Animated hero with a typing code-editor effect and cycling role text
- Content-driven architecture — all copy, projects, skills, and experience live in a single `lib/data.ts` file for easy editing
- Accessible: visible keyboard focus states, `prefers-reduced-motion` support

## Getting started

\`\`\`bash
git clone https://github.com/keerthana0403/portfolio.git
cd portfolio
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view it locally.

## Project structure

\`\`\`
portfolio/
  app/
    layout.tsx      # fonts, metadata
    page.tsx         # page composition
    globals.css       # design tokens (colors, theme)
  components/
    Nav.tsx
    Hero.tsx
    About.tsx
    Experience.tsx
    Projects.tsx
    Skills.tsx
    Contact.tsx
    Footer.tsx
  lib/
    data.ts          # all site content — edit here, not in components
\`\`\`

## Editing content

All text content (roles, experience, projects, skills, contact links) is centralized in `lib/data.ts`. No component files need to change for content updates.

## License

Personal project — feel free to reference the structure, but please don't reuse the content or design as your own.

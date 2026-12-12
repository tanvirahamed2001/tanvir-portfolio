# Tanvir Ahamed Himel — Portfolio

Personal software engineering portfolio for **Tanvir Ahamed Himel** (BSc Computer Science, University of Calgary 2026), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and a hand-written WebGL GLSL 3D Globe hero.

## Key Features

- **Raw WebGL 3D Globe Hero (`src/components/sections/GlobeHero.tsx`):** Custom ray-sphere GLSL fragment shader with drag-to-orbit controls, live latitude/longitude & FPS HUD readouts, and 3 render modes (`TELEMETRY`, `WIREFRAME`, `THERMAL`).
- **Interactive HUD Primitives (`src/components/ui/`):** Circular `LoadingScreen`, fixed `StarfieldBackground`, `HolographicCard` mouse-tilt/glow wrappers, `StarButton` border-beam CTA, and an optional Web Audio `AudioToggle` (off by default).
- **Selected Systems (`src/components/sections/Projects.tsx`):** 6 engineering projects with expandable `+ Architecture` technical specification drawers.
- **Live GitHub Telemetry (`scripts/fetch-github-stats.mjs`):** Automated daily GitHub Actions workflow syncing real 52-week contributions, streaks, and repo language breakdown into `public/data/coding-stats.json`.

## Local Development

```bash
npm install
npm run dev
```

Verify TypeScript types and build for production:

```bash
npm run typecheck
npm run build
npm run preview
```

Manually refresh GitHub coding telemetry (requires `GITHUB_TOKEN` or authenticated `gh` CLI):

```bash
node scripts/fetch-github-stats.mjs
```

## Updating Content

All copy, links, experience entries, projects, skills, and education details live in one typed file:

- [`src/data/content.ts`](src/data/content.ts)

## Pending TODOs

- **Resume PDF:** Place your resume file at `public/resume.pdf` so the Navbar, Hero, and Footer resume links resolve to `/resume.pdf`.
- **Certifications:** Add completed certifications with credential links to `siteContent.education.certifications` in `src/data/content.ts` (hidden while empty).

## Deploying to Vercel

1. Push to GitHub (`github.com/tanvirahamed2001/tanvir-portfolio`).
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Deploy — `vercel.json` enables clean URLs and serves static assets from `public/`.

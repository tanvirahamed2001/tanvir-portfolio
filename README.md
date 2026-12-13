# Tanvir Ahamed Himel — Portfolio

Personal software engineering portfolio for **Tanvir Ahamed Himel** (Bachelor of Computer Science, University of Calgary 2026), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and a hand-written WebGL GLSL 3D Globe hero.

## Key Features

- **Centered WebGL 3D Globe Hero (`src/components/sections/GlobeHero.tsx`):** Custom ray-sphere GLSL globe shader with drag-to-orbit controls, 3D cursor parallax (`u_parallax`), live latitude/longitude & FPS HUD readouts, and 3 render modes (`TELEMETRY`, `WIREFRAME`, `THERMAL`).
- **Cursor Dynamics & Boot Sequence (`src/hooks/useCursorDynamics.ts`, `src/components/BootLoader.tsx`):** 60–120fps `lerp` cursor tracking driving screen parallax, a trailing `.hud-reticle`, and `.sys-card` 3D tilt + spotlight glow after an animated terminal boot sequence.
- **Visual Project Telemetry Dashboards (`src/components/ui/ProjectDashboard.tsx`):** Every project card in Selected Systems includes a `LIVE // NOMINAL` status indicator, 4 KPI counters, an animated SVG sparkline/area chart, a utilization gauge, and an expandable node-pipeline architecture diagram.
- **Live GitHub Telemetry (`scripts/fetch-github-stats.mjs`):** Automated daily GitHub Actions workflow syncing real 52-week contributions, streaks, and repo language breakdown into `public/data/coding-stats.json`.
- **4-Part About Section (`src/components/sections/AboutSection.tsx`):** Engineering bio + UCalgary CS profile followed by Football (Real Madrid CF & Cristiano Ronaldo), Traveling waypoints (India, United States, Canada, Morocco), Anime archive (Code Geass, Hunter x Hunter, Jujutsu Kaisen), and Dota 2 Terrorblade Arcana spotlight using assets in `public/images/about/`.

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

## Updating Content

All copy, links, experience entries, projects, skills, and About media metadata live in one typed file:

- [`src/data/content.ts`](src/data/content.ts)

## Deploying to Vercel

1. Push to GitHub (`github.com/tanvirahamed2001/tanvir-portfolio`).
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Deploy — `vercel.json` enables clean URLs and serves static assets from `public/`.

## AskTan setup

AskTan is powered by a Vercel Serverless Function ([`api/chat.ts`](api/chat.ts)) grounded directly on [`src/data/content.ts`](src/data/content.ts) via [`src/data/asktanKnowledge.ts`](src/data/asktanKnowledge.ts). API keys stay strictly server-side.

### 1. Get a free Google Gemini API key

1. Open [Google AI Studio](https://aistudio.google.com/apikey) and create a Gemini API key (uses `gemini-3.5-flash-lite` on the free tier by default).
2. Copy `.env.example` to `.env.local` for local development and set `GEMINI_API_KEY`:
   ```bash
   cp .env.example .env.local
   ```
   Optional provider swap: set `ASKTAN_PROVIDER=groq` (with `GROQ_API_KEY`) or `ASKTAN_PROVIDER=openrouter` (with `OPENROUTER_API_KEY`) without changing any UI code.

### 2. Set the key in Vercel

1. In Vercel, open **Project → Settings → Environment Variables**.
2. Add `GEMINI_API_KEY` (and optionally `ASKTAN_PROVIDER=gemini`) for **Production**, **Preview**, and **Development**.
3. Redeploy so the `/api/chat` serverless function picks up the variables.

### 3. Run locally with `/api/chat`

- **With Vite (`npm run dev`):** `vite.config.ts` mounts a dev-only proxy at `/api/chat` that loads `.env*` server-side and forwards requests directly to `api/chat.ts`.
- **With Vercel CLI (`vercel dev`):** If you have the Vercel CLI installed (`npm i -g vercel`), run `vercel dev` to emulate the full Vercel routing and serverless runtime locally.

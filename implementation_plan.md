# Implementation Plan — WebGL 3D Globe HUD Portfolio

## 1. Objective & Architectural Summary

A dark, high-contrast engineering HUD portfolio built on **React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + Lucide Icons**, pairing a raw **WebGL GLSL 3D Globe** hero with interactive telemetry upgrades and zero Three.js bundle bloat.

- **Target Repo:** `github.com/tanvirahamed2001/tanvir-portfolio` (Public, Vercel-ready)
- **Content Source:** 100% of verified copy, metrics, experience, projects, skills, and links live in `src/data/content.ts`.

---

## 2. Folder Structure

```text
tanvir-portfolio/
├── .github/workflows/
│   └── update-coding-stats.yml        # Daily GitHub GraphQL stats sync Action
├── public/
│   ├── data/coding-stats.json         # Live 52-week heatmap & repo language stats
│   ├── favicon.svg                    # "TH" monogram favicon (#04060a / #38bdf8)
│   └── og-image.png                   # 1200×630 Open Graph card
│   # TODO: drop resume.pdf into public/resume.pdf
├── scripts/
│   └── fetch-github-stats.mjs         # GitHub GraphQL contribution & language fetcher
├── src/
│   ├── data/content.ts                # Single typed source of truth
│   ├── components/
│   │   ├── ui/
│   │   │   ├── AudioToggle.tsx        # Web Audio API ambient space pad toggle (off by default)
│   │   │   ├── HolographicCard.tsx    # Mouse-tracking 3D tilt + cyan/indigo glow overlay
│   │   │   ├── LoadingScreen.tsx      # Circular SVG progress counter synced to globe readiness
│   │   │   ├── StarButton.tsx         # Primary CTA with orbiting light-beam border
│   │   │   └── StarfieldBackground.tsx# Lightweight 2D starfield canvas (reduced-motion aware)
│   │   ├── layout/
│   │   │   ├── Motion.tsx             # Scroll reveal wrapper respecting useReducedMotion()
│   │   │   ├── Navbar.tsx             # Fixed HUD top bar + FPS readout + audio toggle + mobile drawer
│   │   │   └── Section.tsx            # Standardized section header & container
│   │   └── sections/
│   │       ├── GlobeHero.tsx          # Raw WebGL GLSL ray-sphere globe + drag orbit + 3 shader modes
│   │       ├── Projects.tsx           # 6 HolographicCards with expandable + Architecture spec drawers
│   │       ├── Experience.tsx         # Vertical production timeline (Pfizer, Sattar Metal, Tutor)
│   │       ├── Skills.tsx             # 3×2 engineering stack grid with interactive chips
│   │       ├── CodingStats.tsx        # Live GitHub 52-week heatmap, streaks & language breakdown
│   │       ├── About.tsx              # Operator bio, spoken languages & UCalgary BSc CS card
│   │       └── ContactFooter.tsx      # One-click email copy, socials, Resume & HUD footer
│   ├── App.tsx
│   ├── index.css                      # HUD palette tokens, animations, focus-visible & reduced-motion
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## 3. WebGL Shader & Visual Architecture

- **Palette:** `#04060a` deep obsidian canvas, `rgba(12,16,24,0.72)` glass surfaces, `#eef2f7` primary text, `#8b98ab` secondary slate, `#38bdf8` cyan HUD accent, and `#34d399` emerald live telemetry metrics.
- **Typography:** `Space Grotesk` (`500`, `700`) for display headings, `Inter` (`400–700`) for body text, and `JetBrains Mono` (`400–600`) for HUD indices, shader mode controls, metrics, and architecture specs.
- **Raw WebGL Globe (`GlobeHero.tsx`):**
  - Full-bleed GLSL fragment shader rendering ray-sphere intersection, 3D FBM procedural continents & coastlines, lat/lon graticule grid, day/night terminator lighting, Fresnel atmosphere rim, pulsing land nodes, and an occluded tilted satellite ring.
  - Supports pointer drag-to-orbit with live latitude/longitude HUD readout, live FPS counter, and 3 shader modes (`TELEMETRY`, `WIREFRAME`, `THERMAL`).
  - Respects `prefers-reduced-motion`, pauses when off-tab (`document.hidden`), caps `devicePixelRatio` at `2`, and provides a CSS radial gradient fallback if WebGL is unavailable.

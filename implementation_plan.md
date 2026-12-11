# Implementation Plan — Tanvir Ahamed Himel Portfolio

## 1. Objective & Architectural Summary

A fast, engineering-focused personal portfolio engineered for **10-second recruiter clarity** and **60-second hiring-engineer depth**, deployed as a zero-backend static site on **Vercel**.

- **Stack:** React 19 · TypeScript (strict) · Vite · Tailwind CSS v4 · Framer Motion · `lucide-react`
- **Target Repo:** `github.com/tanvirahamed2001/tanvir-portfolio`
- **Visual Direction:** Clean dark architectural layout (`#0B0D10`) with electric cyan (`#22D3EE`) accents, subtle Framer Motion transitions (`prefers-reduced-motion` aware), and zero WebGL/3D overhead for 95+ Lighthouse performance across all categories.
- **Content Rule:** 100% of copy, metrics, dates, and URLs live in a single strongly-typed data file (`src/data/content.ts`) using verified facts only, with explicit `TODO` markers for `/public/resume.pdf` and certifications.

---

## 2. Folder Structure

```text
tanvir-portfolio/
├── public/
│   ├── favicon.svg               # Sharp dark/cyan "TH" monogram SVG favicon
│   ├── og-image.png              # 1200×630 dark Open Graph card
│   └── og-image.svg              # Editable SVG source for the OG card
│   # TODO: drop resume.pdf into public/resume.pdf
├── src/
│   ├── data/
│   │   └── content.ts            # Single strongly-typed source of truth for all site content
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx        # Sticky 7-item nav, active section spy, 375px mobile drawer
│   │   │   ├── Section.tsx       # Standardized section container, anchor offset & heading
│   │   │   └── Motion.tsx        # FadeIn & HoverCard wrappers wired to useReducedMotion()
│   │   └── sections/
│   │       ├── Hero.tsx          # Name, title, tagline, location pill, CTAs & social icon links
│   │       ├── About.tsx         # 2-paragraph bio + quick facts card
│   │       ├── Experience.tsx    # Vertical timeline (Extern/Pfizer, Sattar Metal, Tutor)
│   │       ├── Projects.tsx      # 2 large Featured cards + 4-card grid + "More on GitHub →"
│   │       ├── Skills.tsx        # 6 grouped technical chip categories
│   │       ├── Education.tsx     # UCalgary BSc CS (2026) + coursework (+ conditional Certs)
│   │       └── ContactFooter.tsx # "Let's build something.", copy-email button, links & footer
│   ├── App.tsx                   # Skip-to-content link + single-page semantic layout
│   ├── index.css                 # Color tokens, Tailwind layers, focus-visible ring, reduced-motion CSS
│   └── main.tsx                  # React root mount
├── index.html                    # SEO title, meta description, OG/Twitter tags, font preconnects
├── implementation_plan.md
├── package.json
├── tsconfig.json
├── vercel.json
├── vite.config.ts
└── README.md
```

---

## 3. Visual System, Background & Motion Architecture

| Token | Value | Role |
| :--- | :--- | :--- |
| `--color-canvas` | `#0B0D10` | Primary near-black page canvas |
| `--color-surface` | `#11151C` | Project cards, timeline surface, mobile drawer |
| `--color-surface-hover` | `#161B24` | Subtle card hover elevation |
| `--color-ink` | `#E6E8EB` | Display headings, titles, primary copy |
| `--color-ink-secondary` | `#9CA3AF` | Body paragraphs, STAR bullets |
| `--color-ink-muted` | `#7A8394` | Dates, subtitles, footer metadata |
| `--color-accent` | `#22D3EE` | Electric cyan links, active nav, timeline nodes, metrics |
| `--color-accent-ink` | `#061015` | High-contrast dark ink on solid `#22D3EE` CTA buttons |

- **Zero-JS Ambient Background:** Pure CSS top-viewport radial cyan glow (`rgba(34, 211, 238, 0.07)`) with an ultra-faint masked hairline grid behind the hero.
- **Reduced Motion:** `Motion.tsx` respects `useReducedMotion()` and disables CSS smooth scrolling & Framer Motion transforms when `prefers-reduced-motion: reduce` is active.

---

## 4. Typography System

- **Body & Display Sans — `Inter`** (`400`, `500`, `600`, `700`)
- **Technical Monospace — `JetBrains Mono`** (`400`, `500`) for section indices, dates, location status, tech stack chips, and metrics.

---

## 5. Component Breakdown

1. **`Navbar.tsx`**: Sticky translucent header, `"TH"` monogram, 5 section links tracked via `IntersectionObserver`, cyan `Resume` CTA, and accessible `375px`-tested mobile drawer.
2. **`Hero.tsx`**: Location pill, H1 name, role subtitle, tagline, `View Projects` + `Download Resume` CTAs, and GitHub/LinkedIn icon links.
3. **`About.tsx`**: 2-paragraph bio + concise monospace facts sidebar.
4. **`Experience.tsx`**: Vertical timeline rail with cyan nodes, STAR bullets, tech tags, and external repo link.
5. **`Projects.tsx`**: 2 large Featured cards (`FlareWatch`, `HoldemNet`) + 4-card grid (`Varkly`, `UAV Sensor Monitor`, `SwiftTrek`, `CineMagic`) + `"More on GitHub →"`.
6. **`Skills.tsx`**: 6 grouped technical categories (`Languages`, `Frontend`, `Backend & APIs`, `Data & AI`, `Cloud & DevOps`, `Enterprise`).
7. **`Education.tsx`**: UCalgary BSc Computer Science (2026) + relevant coursework (+ conditional Certifications block).
8. **`ContactFooter.tsx`**: `"Let's build something."`, `mailto:` link + one-click Copy Email button with `aria-live="polite"` feedback, LinkedIn/GitHub links, and minimal footer.

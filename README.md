# Tanvir Ahamed Himel — Portfolio

Personal software engineering portfolio for **Tanvir Ahamed Himel** (BSc Computer Science, University of Calgary 2026), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Local Development

```bash
npm install
npm run dev
```

To verify TypeScript types and build the production bundle:

```bash
npm run typecheck
npm run build
npm run preview
```

## Updating Content

All copy, links, experience entries, projects, skills, and education details live in a single typed file:

- [`src/data/content.ts`](src/data/content.ts)

To add a new project, append a `ProjectItem` object to `siteContent.projects`.

## Pending TODOs

- **Resume PDF:** Place your resume file at `public/resume.pdf` so the Navbar and Hero resume links resolve to `/resume.pdf`.
- **Certifications:** Add completed certifications with credential links to `siteContent.education.certifications` in `src/data/content.ts` (the Certifications block is automatically hidden while empty).

## Deploying to Vercel

1. Push this repository to GitHub (`github.com/tanvirahamed2001/tanvir-portfolio`).
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Deploy — `vercel.json` enables clean URLs and serves static assets from `public/`.

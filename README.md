# Suraj M Rajeev — Portfolio v2

A cosmic sci-fi HUD personal portfolio featuring a **Z-axis spatial fly-through experience**, lightweight 60fps warp-tunnel canvas effects, chamfered octagonal UI components, and clean split-panel case studies — built with **React 19, TypeScript, Vite, Tailwind CSS v4, and Motion**.

## Highlights

- **Spatial Z-Axis Navigation:** Travel directly into the screen through 5 stations (`HOME` → `ABOUT` → `EXPERIENCE` → `WORK` → `CONTACT`) using mouse wheel, touch swipe, keyboard arrows, top HUD navbar, or right-side depth rail.
- **Lightweight Warp Starfield:** Custom Canvas 2D perspective corridor with velocity-driven star streaks and mouse-reactive lighting (respects `prefers-reduced-motion`).
- **HUD Boot Sequence:** Concentric cobalt ring progress loader (`00%`–`100%`) that opens cleanly into the hero wordmark on initial load.
- **Semantic & Accessible:** Real HTML5 landmarks, selectable text, keyboard navigation (`Escape` closes case studies), SEO metadata, and `Person` JSON-LD schema.
- **Easy Content Architecture:** All profile copy and projects live cleanly inside `src/data/profile.ts` and `src/data/projects.ts`.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7**
- **Tailwind CSS v4**
- **Motion** (`motion/react`)
- **React Router v7**
- **Lucide React**

## Local Development

```bash
pnpm install
pnpm run dev
```

Build for production:

```bash
pnpm run typecheck
pnpm run build
pnpm run preview
```

## Adding New Projects

Append a new typed object to `src/data/projects.ts` and add its optimized image under `src/assets/projects/` (mapped in `src/lib/projectMedia.ts`). The Work gallery and `/work/:slug` case-study route update automatically.

## Deployment (GitHub Pages)

This repository includes an automated GitHub Actions workflow at `.github/workflows/deploy.yml` configured for subpath deployment (`DEPLOY_TARGET=gh-pages` → `/suraj-portfolio-v2/`).

1. Push commits to `main`.
2. In your GitHub repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Wait for the workflow to complete — your portfolio goes live automatically at `https://<username>.github.io/suraj-portfolio-v2/`.

*(Also compatible out of the box with Vercel and Netlify via `vercel.json` and `public/_redirects`.)*

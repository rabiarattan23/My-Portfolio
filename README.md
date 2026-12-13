# Rabia Rattan — Finance & Banking Portfolio

A cinematic, responsive, and modular personal portfolio website for **Rabia Rattan**, an MBA student specializing in Finance and Banking at **Lovely Professional University (LPU)**, Punjab, India.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** GSAP (`ScrollTrigger`), Motion for React (`motion/react`), Lenis (desktop smooth scrolling with automatic `prefers-reduced-motion` and coarse-pointer opt-out)
- **Icons:** Lucide React

## Color Palette

- **Jet Black (`#08090C`)** — Primary architectural dark surface
- **Cerulean Blue (`#007FFF`)** — Interactive controls, active states, timeline lighting, highlights
- **Neon Red (`#FF1744`)** — Restrained precision indicators, selected indices, and profit highlights
- **Supporting Surfaces:** `#11141B` (Cards), `#171A21` (Elevated controls), `#FFFFFF` / `#A0A6B2` (Typography)

## Project Structure

```text
├── public/
│   ├── certificates/          # Verified certificate PDFs & images
│   ├── documents/             # Resume PDF (Rabia-Rattan-CV.pdf)
│   ├── images/                # Profile portrait (rabia-rattan-profile.jpg)
│   └── favicon.svg
├── src/
│   ├── animations/            # GSAP + Lenis scroll controller & Motion variants
│   ├── components/            # Navbar, Footer, ProjectCard, ProjectModal, CertificateCard, etc.
│   ├── data/                  # Centralized editable portfolio content
│   │   ├── personal.ts
│   │   ├── education.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── certificates.ts
│   │   ├── achievements.ts
│   │   ├── experience.ts
│   │   └── visionAndInterests.ts
│   ├── hooks/                 # useReducedMotion, useActiveSection
│   ├── sections/              # Hero, About, Education, Skills, Projects, Certifications, etc.
│   └── styles/                # Tailwind v4 theme & base utilities
├── .env.example
├── vercel.json
└── package.json
```

## Updating Content Without Touching Components

All portfolio information is centralized inside `src/data/`:

- **Profile, Objective, Photo & Resume:** Edit `src/data/personal.ts`. Replace `public/documents/Rabia-Rattan-CV.pdf` or `public/images/rabia-rattan-profile.jpg` to update your resume or portrait.
- **Projects & Research:** Edit `src/data/projects.ts` (including adding publication PDFs, Excel dashboard previews, or verified financial ratio tables).
- **Certifications:** Edit `src/data/certificates.ts` and add PDFs/images to `public/certificates/`.
- **Education, Skills, Achievements & Experience:** Edit `src/data/education.ts`, `src/data/skills.ts`, `src/data/achievements.ts`, and `src/data/experience.ts`.

## Local Development

```bash
npm install
npm run dev
```

To verify TypeScript types and create a production build:

```bash
npm run typecheck
npm run build
npm run preview
```

## GitHub & Vercel Deployment Instructions

1. **Initialize and Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Build Rabia Rattan MBA Finance & Banking portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
   - Framework Preset: **Vite** (automatically detected).
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Click **Deploy**. `vercel.json` is pre-configured with SPA rewrites and security headers.

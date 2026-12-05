# PRANAV.AI — 3D AI Engineer Portfolio

A production-buildable portfolio for **Pranav Sharma**, an aspiring AI/ML engineer in Bengaluru.
It is a single-page experience with dedicated project case studies, an interactive 3D neural-core
hero, a 3D avatar portrait, an interactive technology solar system, a RAG pipeline explainer and a
clearly labelled computer-vision simulation.

Built with **Next.js (App Router) + React + TypeScript**, **Tailwind CSS v4**, **React Three Fiber**,
**Framer Motion**, and selected 3D interaction components from
[Vengeance UI](https://www.vengenceui.com/).

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint
npm run build
npm run start      # serve the production build
node scripts/make-resume.mjs   # regenerate public/resume/Pranav_Sharma_Resume.pdf
node scripts/make-model.mjs    # regenerate public/models/ai-core.glb
```

Node 20+ is recommended (developed on Node 26).

The previous static one-page portfolio (`index.html`, `style.css`, `script.js`) is preserved
untouched in `legacy/` for reference; it is not served by the Next.js app.

---

## Routes

| Route | Content |
| --- | --- |
| `/` | Hero, About, Skills, Projects, AI Lab, Experience, Contact |
| `/projects/pothole-detection` | Computer-vision case study |
| `/projects/tracebloom` | Supply-chain web application case study |
| `/projects/knowledge-assistant` | RAG assistant case study |
| `/sitemap.xml`, `/robots.txt` | SEO endpoints |
| `*` | Custom not-found page |

Case studies are generated from `src/data/projects.ts` through one reusable route
(`src/app/projects/[slug]/page.tsx`), so adding a project is a data change.

---

## Architecture

```
src/
├── app/
│   ├── layout.tsx            # fonts, metadata, header/footer, Person JSON-LD
│   ├── page.tsx              # single-page composition
│   ├── globals.css           # design tokens, utilities, motion guards
│   ├── projects/[slug]/      # reusable case-study route
│   ├── not-found.tsx
│   ├── robots.ts / sitemap.ts
├── components/
│   ├── layout/               # header, footer
│   ├── hero/                 # R3F neural core + fallbacks + hero copy
│   ├── about/                # biography + 3D model viewer
│   ├── skills/               # orbital skills map + text view
│   ├── projects/             # 3D perspective gallery + cards
│   ├── ai-lab/               # RAG visualizer, vision simulation
│   ├── experience/           # timeline
│   ├── contact/              # glowing CTA, copy-email, links
│   └── ui/                   # section heading, reveal, Vengeance UI components
├── data/                     # profile, skills, projects, experience, rag stages
└── lib/                      # cn() helper, nav config
```

### 3D and motion ownership

- **React Three Fiber** owns the hero neural core and the model viewer canvas.
- **Elliptical orbit motion** in the skills solar system is driven by one `requestAnimationFrame`
  loop that writes transforms directly (no React re-render per frame) and pauses on hover, when
  the pause control is used, when off-screen is not relevant, or under reduced motion.
- **Framer Motion** owns UI transitions, scroll reveals and the perspective carousel.
- CSS owns ambient effects (orbit drift, conic glow border, grid backdrop).
- No property is animated by two libraries at once.

### Performance and resilience

- The hero canvas is dynamically imported with `ssr: false`; a CSS core renders until it loads.
- An error boundary swaps in a static core if WebGL fails or the canvas throws.
- `frameloop` stops when the hero is off-screen or the tab is backgrounded.
- Touch/low-power devices get fewer nodes, a lower DPR and a smaller scene.
- `prefers-reduced-motion` disables reveals and pauses the 3D animation.
- Below-the-fold images use `next/image`; the hero does not block the headline or CTAs.
- The solar system scales its orbit radii to the measured stage width so planets never clip on
  narrow screens, and freezes while a planet is hovered or focused so it can be selected.

### Accessibility

- Skip link, semantic landmarks, ordered heading hierarchy.
- Keyboard-operable navigation, mobile menu (`aria-expanded`), carousel arrows, RAG stage
  buttons, vision toggles and the model viewer (arrow keys rotate).
- Skills are available as an interactive map **and** as a full text list; nothing is hover-only.
- Visible focus rings and 44px-class touch targets on primary controls.

---

## Content integrity (important)

The site is intentionally conservative about claims:

- **Project metrics** (120-image dataset, 100% reported test accuracy, five-fold CV, <50 ms/frame,
  800-token chunks, 120-token overlap, 768-dim embeddings) are attributed to the résumé / project
  evaluation and are shown with their limits, not as production benchmarks.
- **No live demos are claimed** where no deployment is verified. Each project says so explicitly.
- **Vector store ambiguity** in the knowledge assistant (Atlas Vector Search vs FAISS mentioned in
  the résumé) is flagged as needing verification against the repository rather than resolved by
  assumption.
- **Shopnverse impact** is marked resume-reported, pending attribution/measurement confirmation.
- **AI Lab demos** run on illustrative data and say "Simulation" on the interface. No visitor file
  is uploaded and no model key exists in the client bundle.
- **No contact form** is rendered, because no backend/email service is configured; email, phone and
  social links are direct and working.

Before publishing, confirm the checklist in `docs/CONTENT-CHECKLIST.md` with Pranav. Update
`profile.siteUrl` in `src/data/profile.ts` once the final domain is known (it feeds metadata,
canonical URLs, sitemap and robots).

---

## Assets and attribution

See [`docs/ASSETS.md`](docs/ASSETS.md). All project visuals and the OG image were generated for
this site; the `ai-core.glb` model is generated procedurally by `scripts/make-model.mjs`. The 3D interaction components are from Vengeance UI (shadcn registry, MIT-licensed project), vendored into
`src/components/ui/` with their imports preserved. Vengeance UI's Solar System registry entry
currently returns 404 on the upstream CDN, so `src/components/ui/solar-system.tsx` implements the
documented `SolarSystem` / `OrbitConfig` / `SolarSystemItem` API locally.

---

## Environment variables

None are required. The portfolio is fully static at request time and makes no server-side calls.
If a real inference demo or contact endpoint is added later:

- Put secrets in `.env.local` (never committed) and document placeholders in `.env.example`.
- Never prefix private keys with `NEXT_PUBLIC_`.
- Validate input and rate-limit the endpoint; keep the demo in simulation mode until that exists.

---

## Deploy

### Vercel

1. Push the repository to GitHub.
2. Import it in Vercel; the framework preset is detected as Next.js.
3. No environment variables are needed for the current build.
4. Deploy a preview, check the routes, résumé download and 3D fallback, then promote.
5. Set `profile.siteUrl` to the production domain before the final deploy so metadata and the
   sitemap are accurate.

### Any Node host

```bash
npm ci
npm run build
npm run start
```

---

## Content updates

| Change | File |
| --- | --- |
| Name, email, links, availability, site URL | `src/data/profile.ts` |
| About copy and principles | `src/data/profile.ts` |
| Skill groups, group icons and related projects | `src/data/skills.ts` |
| 3D avatar | `public/images/avatar-3d.jpg` |
| 3D skill-group icons | `public/images/icons/*.jpg` |
| Projects + full case-study sections | `src/data/projects.ts` |
| Experience / education / credentials | `src/data/experience.ts` |
| RAG stage explanations and sample payloads | `src/data/rag.ts` |
| Résumé PDF | replace `public/resume/Pranav_Sharma_Resume.pdf` |

---

## Project status

Implemented and verified with `tsc --noEmit`, ESLint and `next build`; run locally with
`npm run dev`. Deployment and content approval are manual steps documented above.

# Julia Kantzer, portfolio

I designed and specified this site and built it with Claude Code.

Personal portfolio site, live at https://juliakantzer.com. Vite + React + TypeScript, Tailwind CSS v4 with CSS-variable design tokens, Framer Motion. Static build, no backend. Light mode only.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5175
npm run build      # production build in dist/
npm run preview    # serve the production build locally
npm run lint       # oxlint
npm run og         # re-render public/og-image.png
npm run map        # rebuild the travel map's Europe basemap
npm run clients    # re-capture the client site screenshots in public/work/
```

## Pages

**Homepage** (`/`), in order:

- **Hero:** name, credential line, a short intro, the headshot inside a ring of words, and two buttons.
- **Selected work:** two featured cards that open the case studies, then three smaller projects (including client work) with screenshots and outside links.
- **Education:** a full-width campus photo, then degrees and coursework, including the semester abroad.
- **Experience:** roles in resume order.
- **About:** languages, leadership, interests, a travel map of the semester abroad, and photos that open in a viewer.
- **Contact:** email, LinkedIn, GitHub, and resume over a photo with a burgundy overlay.

**Case studies:**

- `/work/pega`: the AI-guided infrastructure sizing tool built at Pegasystems, with a before and after pipeline diagram.
- `/work/witness-to-history`: the history game, with decisions, the authoring flow, and screenshots.

Both are served by the same app; `vercel.json` rewrites the paths to `index.html` and `App.tsx` picks the page.

**404:** `404.html` is a second Vite entry (see `vite.config.ts`) rendered by `src/notFound.tsx`. It returns a real 404 status and is marked noindex.

**Short links:** `/resume`, `/cv`, `/pega`, `/witness`, and `/contact` redirect via `vercel.json`.

## Edit the content

Every word on the site lives in `src/content.ts`. Components never hard-code text, so you can change copy, reorder bullets, or add a role without touching JSX.

| Export | What it controls |
|---|---|
| `site` | Name, email, LinkedIn, GitHub, resume path, headshot |
| `hero` | Greeting, credential line, intro, ring words, buttons |
| `nav` | Header links |
| `featuredWork`, `sideProjects` | Cards in Selected work |
| `pegaPage`, `witnessPage`, `pegaFlow` | The two case study pages and the Pega diagram |
| `education`, `experience` | Degrees and roles |
| `about`, `leadership`, `travel`, `photos`, `aboutPhotos` | The About section, the travel map, and its photos |
| `contact`, `footer`, `notFound` | Contact, footer, and the 404 page |

**Resume:** replace `public/JuliaKantzerResume.pdf` (keep the name, since it is what visitors save it as).

**Headshot:** replace `public/headshot.jpg` with a square image, 800px or larger.

**Photos:** `public/photos/`. WebP, about 1000px on the long edge, with location metadata stripped. Each photo's alt text lives once in `photos`.

**Screenshots:** `public/work/`. Give each its real `width` and `height` so the page does not shift while it loads.

## Fonts

Self-hosted in `public/fonts/`:

- **Gambetta** for display type: the name, section headings, and card titles.
- **Switzer** for body text and UI.

## Color tokens

Defined at the top of `src/index.css`:

| Token | Value | Use |
|---|---|---|
| `--ivory` | `#f7f2ec` | Default background |
| `--navy` | `#1b2236` | Text, dark bands |
| `--burgundy` | `#7a2e3a` | Accent, Contact band |
| `--blush` | `#ebcfcb` | Accent on dark bands, screenshot backdrops |
| `--blush-tint` | `#f2e2dd` | Light alternate bands, card surfaces |
| `--line` | `#ddd3ca` | Rules and borders |

Components use role names (`--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--accent-ink`, `--line`). The `tone-blush`, `tone-navy`, and `tone-burgundy` classes reassign those roles for a band, so the same component reads correctly on any background. Tailwind reads them through the `@theme inline` block, so utilities like `bg-surface` and `text-muted` follow along. All pairs pass WCAG AA; the ratios are noted in the CSS.

## Motion

Scroll reveals and the hero entrance switch off under `prefers-reduced-motion`.

## Print

Cmd P on the homepage prints a one-page summary: name, credential, contact line, Selected work as text, Education, Experience, Leadership, and Languages. Images, the map, nav, buttons, and colored backgrounds are hidden. Styles live under `@media print` in `src/index.css`.

## Open Graph image

`public/og-image.png` is the 1200x630 preview shown when the link is shared. Its source is `scripts/og-image.html`. Edit that file, then run `npm run og` to render it with Playwright. The first run on a new machine may need `npx playwright install chromium`. Bump the `?v=` on `og:image` in `index.html` afterward.

## Deploy

Hosted on Vercel. Every push to `main` deploys automatically. `vercel.json` holds the rewrites, redirects, caching, and security headers.

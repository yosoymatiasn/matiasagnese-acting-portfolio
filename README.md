# MATIAS AGNESE — Acting Portfolio

A small, mobile-first portfolio built with Next.js, React, TypeScript, and CSS.

## Start the site

You need Node.js 22.13 or newer.

```bash
nvm use
npm install
npm run dev
```

Then open the local URL shown in the terminal.

Before committing a larger change, run:

```bash
npm run build
npm run lint
```

On Netlify, `netlify.toml` runs `npm run build:netlify` and publishes the native
Next.js output in `.next/`. The regular `npm run build` uses Vinext for Sites.

## Where things live

```text
app/
  page.tsx              Home page
  about/page.tsx        About page
  resume/page.tsx       Résumé page
  reel/page.tsx         Screen reel and featured episode
  photos/page.tsx       Full headshots and production stills
  contact/page.tsx      Direct and management contact
  layout.tsx            Fonts and site metadata
  globals.css           Shared visual styles and responsive rules
  components/
    site-header.tsx     Navigation and mobile menu
    site-footer.tsx     Footer and profile links
    headshots.tsx       Aligned homepage headshot panels
    featured-reel.tsx   Shared video player
    photo-viewer.tsx    Shared full-photo viewer and downloads
  data/
    portfolio.ts        Bio, links, homepage portraits, credits, and stills
    headshots.ts        Additional portraits for the Photos page

public/                 Headshots, favicon, and social preview images
```

## Common edits

- Change biography, credits, contact details, navigation, or social links in
  `app/data/portfolio.ts`.
- Replace a headshot in `public/`, then update `heroImages` in
  `app/data/portfolio.ts`. Use a compressed WebP (around 1200px wide) for `src`
  and the original JPEG for `downloadSrc`. The `position` value controls
  its crop (horizontal, vertical).
- Add gallery-only headshots to `public/portraits/`, then list them in
  `app/data/headshots.ts` with `src`, `alt`, and an
  optional `downloadSrc`.
- Add production stills to `public/stills/`, then list them in
  `productionStills` in `app/data/portfolio.ts`. Give each group a `project`
  name and a `photos` list. Include `src` for each photo (for example,
  `/stills/svu.webp`), `alt`, `width`, and `height`. Add `downloadSrc` if the
  image can be downloaded.
- The homepage and Reel page play a silent placeholder montage while `featuredScene.src` is empty.
  When the SVU footage is ready, put the MP4 in `public/` and set
  `featuredScene.src` (for example `/svu-scene.mp4`). Set `poster` to a still from
  the clip and `captions` to an English WebVTT file. The section automatically
  uses the real clip and still once the source is set.
- Use **Print or save as PDF** on the Résumé page to export the current credits.
- Contact links open the visitor’s email app. Update the direct and agent
  addresses in `app/data/portfolio.ts`.
- Change page structure in the relevant `page.tsx` file.
- Change colors, spacing, typography, or responsive behavior in
  `app/globals.css`.

The remaining configuration and worker files support the local build and Sites
runtime. You generally will not need to edit them.

## Design and maintenance

The homepage leads with three portraits; the center is the focal point. Charcoal,
warm white, restrained typography, and quiet transitions carry across all pages.
Keep the homepage concise and let the headshots speak. No promotional tagline.

You can ask Codex for changes or edit the content file yourself; there is no
separate admin interface. Save a file while the dev server runs to see the update.
This checkout is the working preview; publishing is a separate step.

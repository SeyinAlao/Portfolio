# Alao Oluwaseyin | Portfolio

A single-page portfolio presented as an exhibition: a camcorder intro, a 3D stack of polaroids that develop like instant film, projects hung as framed prints on a gallery wall, and experience laid out as a film contact sheet.

**Live:** https://portfolio-three-mocha-sh0pemwljn.vercel.app/

## Stack

- **SvelteKit 2 with Svelte 5 runes**, prerendered and deployed on Vercel
- **Tailwind CSS 4** for layout utilities, with component-scoped CSS for the bespoke pieces
- **Threlte 8 and three.js** for the hero polaroid stack, including a custom film-development shader
- **GSAP 3** (ScrollTrigger and SplitText) for the hero text reveal, the gallery wall and the contact sheet
- **Web Audio API** for the opt-in ambient track and the synthesised shutter click

There is no global store library; shared client state (the sound toggle) is a small rune-based class in `src/lib/sound/`.

## Getting started

```bash
npm install
npm run dev       # local development
npm run build     # production build
npm run preview   # serve the build
npm run check     # svelte-check and TypeScript
npm run lint      # Prettier and ESLint
```

## Updating content

- **Copy:** typed modules in `src/lib/data/` (`profile.ts`, `projects.ts`, `experience.ts`, `about.ts`).
- **Project screenshots:** add `src/lib/assets/projects/<slug>.webp` (1200×900, 4:3, ideally under 150 KB). It is picked up by slug; projects without one show a placeholder.
- **Ambient track:** add `static/audio/ambient.mp3`. The "Now playing" chip only renders when the file exists at build time.
- **Domain:** `SITE_URL` in `src/lib/config/site.ts` drives the canonical and Open Graph URLs.

## How it is put together

- `src/lib/motion/` holds the motion tokens (durations, easings, media queries) and the GSAP code, written as Svelte attachments. GSAP is code-split and only loaded when a section needs it: the SplitText hero reveal from 48rem up, the gallery wall from 64rem up, and the contact sheet as it approaches the viewport. Every GSAP animation runs inside `gsap.matchMedia()`, so it is reverted on unmount and has reduced-motion and small-screen variants. On phones the hero text rises with a CSS animation instead, which keeps GSAP off the critical path.
- `src/lib/intro/` decides before first paint whether to play the intro. A tiny inline script, injected by `src/hooks.server.ts`, checks `sessionStorage` and `prefers-reduced-motion` and sets a class on `<html>`. The overlay itself is pure CSS, so it never flashes, never blocks the hero from painting, and clears itself even if JavaScript fails.
- `src/lib/components/hero/` contains the polaroid stack. The 3D scene is lazy-loaded only on devices with a fine pointer, a wide viewport, at least 4 GB of memory, no Save-Data preference and a performant WebGL2 context (`canRenderHeroScene` in `src/lib/utils/browser.ts`). Everyone else gets the static DOM stack, which stays clickable and, from 48rem up, develops with a CSS transition.
- Sections below the fold use `content-visibility: auto`, so they cost nothing until they approach the viewport.
- The gallery wall uses `position: sticky` for pinning, with its height computed in CSS, and ScrollTrigger only drives transforms. That keeps the layout identical before and after JavaScript loads, so there is no layout shift.

## Accessibility

- Every section is semantic HTML (articles, ordered lists, headings in order); decorative layers are `aria-hidden`.
- The intro never traps focus: any key, click or tap skips it, and it is skipped entirely under `prefers-reduced-motion`.
- Keyboard focus inside the gallery wall scrolls the wall to the focused print.
- The sound chip is a native toggle button with `aria-pressed`, off by default, and never plays without a user gesture.

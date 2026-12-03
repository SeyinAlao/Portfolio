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
- **Currently placard:** edit `src/lib/data/currently.ts` (what you are building, reading and listening to) and bump its `updated` month.
- **CV:** replace `static/seyin-alao-cv.pdf`. The download link reads its path from `profile.cv` in `src/lib/data/profile.ts`.
- **Project screenshots:** add `src/lib/assets/projects/<slug>.webp` (1200×900, 4:3). It is picked up by slug and resized at build time into AVIF and WebP variants; projects without one show a placeholder.
- **Ambient track:** add `static/audio/ambient.mp3`. The "Now playing" chip only renders when the file exists at build time.
- **Domain:** `SITE_URL` in `src/lib/config/site.ts` drives the canonical and Open Graph URLs.

## Contact form

The form posts to `src/routes/api/contact/+server.ts`, which validates the request with the schema in `src/lib/contact/` and sends it through [Resend](https://resend.com). Set these environment variables locally in `.env` and in the Vercel project settings:

| Variable           | Purpose                                                                                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`   | API key from the Resend dashboard                                                                                                                        |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries. With the default `onboarding@resend.dev` sender, this must be the email on your Resend account until you verify a domain. |

Without them the endpoint answers `503` and the form shows a mailto fallback.

## How it is put together

- `src/lib/motion/` holds the motion tokens (durations, easings, media queries) and the GSAP code, written as Svelte attachments. GSAP is code-split and loaded only when a section needs it: the hero line reveal at idle while the intro plays, the gallery wall at idle from 64rem up, and the contact sheet as it approaches the viewport. The gallery wall, the contact-sheet reveal and the About terminal are dynamically imported on capable devices only, so phones never download them and get the static layouts instead. Every GSAP animation runs inside `gsap.matchMedia()`, so it is reverted on unmount and respects reduced motion. CSS easing and duration tokens live in `src/app.css`, and their GSAP counterparts in `src/lib/motion/tokens.ts`.
- Device capability is decided once, before first paint. A tiny inline script from `src/lib/intro/intro.ts`, injected by `src/hooks.server.ts`, runs the rule from `src/lib/utils/browser.ts` (fine pointer, 768px and up, enough memory, no Save-Data, motion allowed, performant WebGL) and adds `capable` to `<html>`; `canRenderHeroScene()` reads that class, and CSS uses it through the `capable:` variant, so layouts never shift. On capable devices it also checks `sessionStorage` and starts the intro. Everyone else never sees the intro. The overlay is pure CSS on two composited shutter blades, so it never flashes and never blocks the hero from painting.
- `src/lib/components/hero/` contains the polaroid stack. The 3D scene is lazy-loaded only on devices with a fine pointer, a wide viewport, at least 4 GB of memory, no Save-Data preference and a performant WebGL2 context (`canRenderHeroScene` in `src/lib/utils/browser.ts`). Everyone else gets the static DOM stack, which stays clickable and, from 48rem up, develops with a CSS transition.
- Sections below the fold use `content-visibility: auto`, so they cost nothing until they approach the viewport.
- The gallery wall uses `position: sticky` for pinning, with its height computed in CSS, and ScrollTrigger only drives transforms. That keeps the layout identical before and after JavaScript loads, so there is no layout shift.

## Accessibility

- Every section is semantic HTML (articles, ordered lists, headings in order); decorative layers are `aria-hidden`.
- The intro never traps focus: any key, click or tap skips it, and it is skipped entirely under `prefers-reduced-motion`.
- Keyboard focus inside the gallery wall scrolls the wall to the focused print.
- The sound chip is a native toggle button with `aria-pressed`, off by default, and never plays without a user gesture.

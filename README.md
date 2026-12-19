# Alao Oluwaseyin | Portfolio

A single-page portfolio presented as a quiet gallery visit: a fixed rail with the gallery's opening hours in Lagos time, a two-tone hero sentence underlined in grease pencil, projects hung as framed prints on a gallery wall, and experience laid out as a contact sheet.

**Live:** https://seyinalao.dev

## Stack

- **SvelteKit 2 with Svelte 5 runes**, prerendered and deployed on Vercel
- **Tailwind CSS 4** for layout utilities, with component-scoped CSS for the bespoke pieces
- **GSAP 3** (ScrollTrigger) for the gallery wall and the contact sheet; everything else is CSS and the View Transitions API
- **Geist** for all text and **JetBrains Mono** for labels, self-hosted through Fontsource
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

- `src/lib/motion/` holds the motion tokens (durations, easings, media queries) and the GSAP code, written as Svelte attachments. GSAP is code-split and loaded only when a section needs it: the gallery wall at idle from 64rem up, and the contact sheet as it approaches the viewport. The hero's word-by-word entrance, the grease-pencil stroke and the section reveals are plain CSS, switched on by the `motion` class. The gallery wall, the contact-sheet reveal and the About terminal are dynamically imported on capable devices only, so phones never download them and get the static layouts instead. Every GSAP animation runs inside `gsap.matchMedia()`, so it is reverted on unmount and respects reduced motion. CSS easing and duration tokens live in `src/app.css`, and their GSAP counterparts in `src/lib/motion/tokens.ts`.
- The theme, motion preference and device capability are decided once, before first paint. A tiny inline script from `src/lib/boot.ts`, injected by `src/hooks.server.ts`, applies the saved or system theme, adds `motion` when reduced motion is off, and runs the rule from `src/lib/utils/browser.ts` (fine pointer, 768px and up, enough memory, no Save-Data, motion allowed, performant WebGL) to add `capable` to `<html>`. `isCapableSession()` reads that class, and CSS uses it through the `capable:` variant, so layouts never shift.
- Navigation lives in `src/lib/components/layout/`: a fixed rail from 64rem up and a top bar with a native `<dialog>` menu below it. Both read the same links from `src/lib/navigation/sections.ts`, and the active link follows the section in view through `src/lib/navigation/active-section.svelte.ts`.
- The gallery-hours line is computed in `Africa/Lagos` time by `src/lib/utils/gallery-hours.ts` and rendered after mount, so the prerendered HTML never disagrees with the visitor's clock.
- The gallery wall uses `position: sticky` for pinning, with its height computed in CSS, and ScrollTrigger only drives transforms. That keeps the layout identical before and after JavaScript loads, so there is no layout shift.

## Accessibility

- Every section is semantic HTML (articles, ordered lists, headings in order); decorative layers are `aria-hidden`.
- The phone menu is a modal `<dialog>`: focus moves into it, Escape closes it and focus returns to the Menu button.
- With `prefers-reduced-motion`, every entrance, stroke and theme reveal is skipped and the content is shown as it ends up.
- Keyboard focus inside the gallery wall scrolls the wall to the focused print.
- The sound chip is a native toggle button with `aria-pressed`, off by default, and never plays without a user gesture.

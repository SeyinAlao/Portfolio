# Alao Oluwaseyin | Portfolio

A single-page portfolio presented as a quiet gallery visit: a fixed rail with the gallery's opening hours in Lagos time, a hero sentence underlined in grease pencil over a looping film of a Lagos gallery room, five projects hung as framed pieces with wall labels, an archive, experience as an accordion, a reading room of articles, and a right-click gallery map.

**Live:** https://seyinalao.dev

## Stack

- **SvelteKit 2 with Svelte 5 runes**, prerendered and deployed on Vercel
- **Tailwind CSS 4** for layout utilities, with component-scoped CSS for the bespoke pieces
- **No animation library:** motion is CSS transitions, `@starting-style`, IntersectionObserver and the View Transitions API
- **Geist** for all text and **JetBrains Mono** for labels, self-hosted through Fontsource
- **Vitest** for unit tests of the pure logic and a content check that guards the data files

There is no global store library. Shared client state (the theme, the active section, the hero's picture lights) lives in small rune-based classes next to the code that uses them, and media queries are read through Svelte's reactive `MediaQuery` rather than hand-written listeners.

## Getting started

```bash
npm install
npm run dev       # local development
npm run build     # production build
npm run preview   # serve the build
npm run check     # svelte-check and TypeScript
npm run lint      # Prettier and ESLint
npm test          # Vitest unit and content tests
```

## Updating content

- **Copy:** typed modules in `src/lib/data/` (`profile.ts`, `projects.ts`, `experience.ts`, `about.ts`). Their shapes live in `src/lib/types/content.ts`, so a new project, role, article or study is a data entry, not new markup. `npm test` checks the data for duplicate keys, out-of-order roles and articles, bad dates and hero frames without a still.
- **Writing:** add an entry to `src/lib/data/writing.ts` (title, date, topic, outlet, link). The list sorts itself newest first. Mark an entry `draft: true` to keep it off the site, and edit `writingInProgress` to change the "on the desk next" line.
- **Project loops:** export a short muted MP4 to `static/loops/<slug>.mp4` and set `loop: '/loops/<slug>.mp4'` on the exhibit in `projects.ts`. It plays only while in view and never with reduced motion; the screenshot is its poster.
- **Currently placard:** edit `src/lib/data/currently.ts` (what you are building, reading and listening to) and bump its `updated` month.
- **CV:** replace `static/seyin-alao-cv.pdf`. The download link reads its path from `profile.cv` in `src/lib/data/profile.ts`.
- **Project screenshots:** add `src/lib/assets/projects/<slug>.webp` (1200×900, 4:3). It is picked up by slug and resized at build time into AVIF and WebP variants; projects without one show a placeholder.
- **Domain:** `SITE_URL` in `src/lib/config/site.ts` drives the canonical URL, the Open Graph tags, the JSON-LD person record and `/sitemap.xml`. The first project address on Vercel redirects permanently to it through `redirects` in `vercel.json`.
- **Link preview:** replace `static/og.jpg` (1200×630). Its alt text and size are in `site.ogImage`.

## Contact form

The form posts to `src/routes/api/contact/+server.ts`, which only accepts JSON up to 20 KB, validates it with the schema in `src/lib/contact/`, checks a [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) token with Cloudflare, and then sends the message through [Resend](https://resend.com). The widget runs invisibly and only asks the visitor to tick a box when Cloudflare is unsure. Its script loads when the form comes near the viewport, so it costs nothing on first paint. A honeypot field and a minimum fill time drop the crudest bots before a Turnstile check is spent.

Copy `.env.example` to `.env` for local work (it holds Cloudflare's public test keys) and set these in the Vercel project settings:

| Variable                    | Purpose                                                                                                                                                  |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key. Read at build time, so the build fails without it.                                                                                   |
| `TURNSTILE_SECRET_KEY`      | Turnstile secret key                                                                                                                                     |
| `RESEND_API_KEY`            | Resend API key with sending access only                                                                                                                  |
| `CONTACT_TO_EMAIL`          | Inbox that receives enquiries. With the default `onboarding@resend.dev` sender, this must be the email on your Resend account until you verify a domain. |

Without the server-side ones the endpoint answers `503` and the form shows a mailto fallback. A Vercel Firewall rate-limit rule on `/api/contact` (5 requests per IP per 10 minutes, then `429`) stops a single address from burning through the Turnstile checks or the Resend quota; it lives in the Vercel dashboard rather than this repository.

## How it is put together

- `src/lib/motion/` holds the motion tokens and small Svelte attachments: section reveals, the cursor label over the exhibits, and play-in-view for project loops. The hero's word-by-word entrance, the grease-pencil stroke and the reveals are plain CSS, switched on by the `motion` class.
- The theme and motion preference are decided once, before first paint. A tiny inline script from `src/lib/boot.ts`, injected by `src/hooks.server.ts`, applies the saved theme (or the system one) and adds `motion` when reduced motion is off, so layouts never shift.
- Navigation lives in `src/lib/components/layout/`: a fixed rail from 64rem up and a top bar with a native `<dialog>` menu below it. Both read the same links from `src/lib/navigation/sections.ts`, and the active link follows the section in view through `src/lib/navigation/active-section.svelte.ts`.
- The gallery-hours line is computed in `Africa/Lagos` time by `src/lib/utils/gallery-hours.ts` and rendered after mount, so the prerendered HTML never disagrees with the visitor's clock.
- Right-clicking anywhere but a link, a field or selected text opens the gallery map from `src/lib/components/layout/PageMenu.svelte`: the rooms, a light, dark or system theme switch, copy email, the CV and the source. Shift + right-click always gives the browser's own menu, and touch devices never see it.

- The hero sits on an eight-second loop of a Lagos gallery room: late light falls through a breeze-block screen and a linen curtain onto three frames, with Oja and this site either side of an adire cloth, a bench, a carved stool and a terrazzo floor (`static/hero/`, poster in `src/lib/assets/hero/`). Each project frame has a brass picture light with a pull cord. On desktop, both lights are on when the page loads, pulling a cord switches its light off and on, hovering or focusing an unlit frame warms its light, and clicking a lit frame scrolls to that exhibit. The project pictures are not in the film: it hangs blank paper in their place, and `src/lib/components/hero/HeroArt.svelte` lays each project still onto that paper with a CSS perspective transform, so the work stays sharp at any size. Unlit, the still is multiplied with the film and takes the room's light; lit, a clean copy fades in above the page's shade. The lamps' glow on the frame and wall is rendered as separate layers (`static/hero/light-*.webp`) that the page screens over the film. The homography for each picture and the frame and cord outlines come from `src/lib/components/hero/hotspots.json`. The poster is the first paint everywhere; the film only loads from 48rem up with motion allowed and no Save-Data, as a single file chosen up front (`src/lib/components/hero/loop-source.ts`: the WebM where VP9 plays, otherwise the MP4), plays while on screen, and fades and lifts away as you scroll where the browser supports scroll-driven animations. In light mode the film is warmed and washed toward the paper so it sits in the page. Set `HERO_LOOP_ENABLED` in `src/lib/config/site.ts` to `false` to go back to the plain hero.
- The loop is rendered in Blender, not drawn live. `scripts/hero-loop/render.py` builds the room, renders 64 frames at 8 fps and rewrites `hotspots.json` (`pip install bpy==4.2.0` on Python 3.11, then `python scripts/hero-loop/render.py --out /tmp/hero-frames`, plus `--light portfolio` and `--light oja` for the lamp layers); `scripts/hero-loop/encode.sh /tmp/hero-frames` interpolates it to 24 fps and writes the WebM, MP4, poster and light layers. A new project still shows up without a re-render; re-render when a frame moves.
- The Studies wall lists its pieces in `src/lib/data/studies.ts`; each one is code-split and mounted as it nears the viewport.

## Accessibility

- Every section is semantic HTML (articles, ordered lists, headings in order); decorative layers are `aria-hidden`.
- The phone menu is a modal `<dialog>`: focus moves into it, Escape closes it and focus returns to the Menu button.
- With `prefers-reduced-motion`, every entrance, stroke and theme reveal is skipped and the content is shown as it ends up.
- The gallery map is a `role="menu"` with arrow-key, Home, End and Escape handling, and it also opens from the keyboard's context-menu key.
- Experience rows are native `<details>` elements, so they open with Enter or Space without any script.

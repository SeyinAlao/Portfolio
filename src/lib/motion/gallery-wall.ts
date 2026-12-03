import type { Attachment } from 'svelte/attachments';
import { loadScrollTrigger } from './gsap';
import { registerProjectScrollResolver, scrollBehavior } from './project-navigation';
import { EASE, GALLERY, IDLE_TIMEOUT_MS, MEDIA } from './tokens';
import { idle, whenMediaMatches } from './triggers';

const SELECTORS = {
	viewport: '[data-wall-viewport]',
	track: '[data-wall-track]',
	print: '[data-print]',
	parallax: '[data-parallax]'
} as const;

const LIT_CLASS = 'is-lit';

export const galleryWall: Attachment<HTMLElement> = (wall) => {
	let disposed = false;
	let media: gsap.MatchMedia | undefined;

	const stopWaiting = whenMediaMatches(MEDIA.galleryWall, async () => {
		await idle(IDLE_TIMEOUT_MS);
		const { gsap, ScrollTrigger } = await loadScrollTrigger();
		if (disposed) return;
		media = gsap.matchMedia();

		media.add(MEDIA.galleryWall, () => {
			const viewport = wall.querySelector<HTMLElement>(SELECTORS.viewport);
			const track = wall.querySelector<HTMLElement>(SELECTORS.track);
			if (!viewport || !track) return;

			const prints = gsap.utils.toArray<HTMLElement>(SELECTORS.print, wall);
			const distance = () => Math.max(track.scrollWidth - viewport.clientWidth, 1);

			const walk = gsap.to(track, {
				x: () => -distance(),
				ease: EASE.none,
				scrollTrigger: {
					trigger: wall,
					start: 'top top',
					end: 'bottom bottom',
					scrub: GALLERY.scrub,
					invalidateOnRefresh: true
				}
			});

			for (const print of prints) {
				ScrollTrigger.create({
					trigger: print,
					containerAnimation: walk,
					start: GALLERY.spotlightStart,
					end: GALLERY.spotlightEnd,
					toggleClass: LIT_CLASS
				});

				const frame = print.querySelector(SELECTORS.parallax);
				if (!frame) continue;
				gsap.fromTo(
					frame,
					{ xPercent: GALLERY.parallaxPercent },
					{
						xPercent: -GALLERY.parallaxPercent,
						ease: EASE.none,
						scrollTrigger: {
							trigger: print,
							containerAnimation: walk,
							start: 'left right',
							end: 'right left',
							scrub: true
						}
					}
				);
			}

			const scrollTopFor = (target: HTMLElement): number | null => {
				const print = target.closest<HTMLElement>(SELECTORS.print);
				const trigger = walk.scrollTrigger;
				if (!print || !trigger || !wall.contains(print)) return null;
				const centre = print.offsetLeft + print.offsetWidth / 2 - viewport.clientWidth / 2;
				const progress = gsap.utils.clamp(0, 1, centre / distance());
				return trigger.start + progress * (trigger.end - trigger.start);
			};

			const followFocus = (event: FocusEvent) => {
				const top = scrollTopFor(event.target as HTMLElement);
				if (top !== null && Math.abs(window.scrollY - top) > 1) {
					window.scrollTo({ top, behavior: scrollBehavior() });
				}
			};

			const unregister = registerProjectScrollResolver(scrollTopFor);
			wall.addEventListener('focusin', followFocus);
			document.fonts.ready.then(() => ScrollTrigger.refresh());

			return () => {
				unregister();
				wall.removeEventListener('focusin', followFocus);
			};
		});
	});

	return () => {
		disposed = true;
		stopWaiting();
		media?.revert();
	};
};

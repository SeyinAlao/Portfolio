import type { Attachment } from 'svelte/attachments';
import { loadScrollTrigger } from './gsap';
import { CONTACT_SHEET, EASE, MEDIA } from './tokens';
import { whenNearViewport } from './triggers';

const SELECTORS = { strip: '[data-strip]', exposure: '[data-exposure]' } as const;
const CONDITIONS = { wide: MEDIA.wide, motion: MEDIA.motionAllowed } as const;

export const contactSheet: Attachment<HTMLElement> = (sheet) => {
	let disposed = false;
	let media: gsap.MatchMedia | undefined;

	const stopWaiting = whenNearViewport(sheet, async () => {
		const { gsap } = await loadScrollTrigger();
		if (disposed) return;
		media = gsap.matchMedia();

		media.add(CONDITIONS, (context) => {
			const { wide, motion } = context.conditions as Record<keyof typeof CONDITIONS, boolean>;
			if (!motion) return;

			for (const strip of gsap.utils.toArray<HTMLElement>(SELECTORS.strip, sheet)) {
				if (strip.getBoundingClientRect().top < window.innerHeight) continue;
				const offset = wide
					? { xPercent: CONTACT_SHEET.offsetPercent }
					: { yPercent: CONTACT_SHEET.compactOffsetPercent };
				gsap
					.timeline({
						scrollTrigger: { trigger: strip, start: CONTACT_SHEET.start, once: true },
						defaults: { duration: CONTACT_SHEET.duration, ease: EASE.out }
					})
					.from(strip, { ...offset, opacity: 0, clearProps: 'opacity,transform' })
					.from(
						strip.querySelector(SELECTORS.exposure),
						{ opacity: 0, clearProps: 'opacity' },
						CONTACT_SHEET.contentDelay
					);
			}
		});
	});

	return () => {
		disposed = true;
		stopWaiting();
		media?.revert();
	};
};

import type { Attachment } from 'svelte/attachments';
import { isIntroCovering, whenIntroRevealed } from '$lib/intro/intro';
import { loadSplitText, type Gsap, type SplitTextStatic } from './gsap';
import { EASE, HERO_REVEAL, IDLE_TIMEOUT_MS, MEDIA } from './tokens';
import { idle } from './triggers';

type RevealBuilder = (gsap: Gsap, SplitText: SplitTextStatic, node: HTMLElement) => gsap.core.Tween;

function introReveal(build: RevealBuilder): Attachment<HTMLElement> {
	return (node) => {
		if (!isIntroCovering()) return;

		let disposed = false;
		let media: gsap.MatchMedia | undefined;

		const setUp = async () => {
			await idle(IDLE_TIMEOUT_MS);
			const [{ gsap, SplitText }] = await Promise.all([loadSplitText(), document.fonts.ready]);
			if (disposed || !isIntroCovering()) return;

			media = gsap.matchMedia();
			media.add(MEDIA.motionAllowed, () => {
				const tween = build(gsap, SplitText, node).eventCallback('onComplete', () =>
					media?.revert()
				);
				whenIntroRevealed().then(() => {
					if (!disposed) tween.play();
				});
			});
		};
		void setUp();

		return () => {
			disposed = true;
			media?.revert();
		};
	};
}

export const revealHeading = introReveal((gsap, SplitText, node) => {
	const { lines } = SplitText.create(node, { type: 'lines', tag: 'span' });
	return gsap.from(lines, {
		paused: true,
		opacity: 0,
		yPercent: HERO_REVEAL.headingOffsetPercent,
		duration: HERO_REVEAL.duration,
		stagger: HERO_REVEAL.stagger,
		ease: EASE.out
	});
});

export const revealTagline = introReveal((gsap, SplitText, node) => {
	const { lines } = SplitText.create(node, { type: 'lines', mask: 'lines', tag: 'span' });
	return gsap.from(lines, {
		paused: true,
		yPercent: 100,
		duration: HERO_REVEAL.duration,
		stagger: HERO_REVEAL.stagger,
		delay: HERO_REVEAL.taglineDelay,
		ease: EASE.out
	});
});

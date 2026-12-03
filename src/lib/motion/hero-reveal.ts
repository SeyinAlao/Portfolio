import type { Attachment } from 'svelte/attachments';
import { isIntroCovering, whenIntroRevealed } from '$lib/intro/intro';
import { loadSplitText, type Gsap, type SplitTextStatic } from './gsap';
import { EASE, HERO_REVEAL, MEDIA } from './tokens';

type RevealBuilder = (
	gsap: Gsap,
	SplitText: SplitTextStatic,
	node: HTMLElement,
	onComplete: () => void
) => gsap.core.Tween;

function introReveal(build: RevealBuilder): Attachment<HTMLElement> {
	return (node) => {
		if (!isIntroCovering() || !window.matchMedia(MEDIA.heroTextReveal).matches) return;

		let disposed = false;
		let media: gsap.MatchMedia | undefined;

		Promise.all([loadSplitText(), document.fonts.ready]).then(([{ gsap, SplitText }]) => {
			if (disposed || !isIntroCovering()) return;
			media = gsap.matchMedia();
			media.add(MEDIA.heroTextReveal, () => {
				const tween = build(gsap, SplitText, node, () => media?.revert());
				whenIntroRevealed().then(() => {
					if (!disposed) tween.play();
				});
			});
		});

		return () => {
			disposed = true;
			media?.revert();
		};
	};
}

export const revealCharacters = introReveal((gsap, SplitText, node, onComplete) => {
	const split = SplitText.create(node, { type: 'words, chars', tag: 'span' });
	return gsap.from(split.chars, {
		paused: true,
		opacity: 0,
		yPercent: HERO_REVEAL.charOffsetPercent,
		duration: HERO_REVEAL.charDuration,
		stagger: HERO_REVEAL.charStagger,
		ease: EASE.out,
		onComplete
	});
});

export const revealLines = introReveal((gsap, SplitText, node, onComplete) => {
	const split = SplitText.create(node, { type: 'lines', mask: 'lines', tag: 'span' });
	return gsap.from(split.lines, {
		paused: true,
		yPercent: 100,
		duration: HERO_REVEAL.lineDuration,
		stagger: HERO_REVEAL.lineStagger,
		delay: HERO_REVEAL.lineDelay,
		ease: EASE.out,
		onComplete
	});
});

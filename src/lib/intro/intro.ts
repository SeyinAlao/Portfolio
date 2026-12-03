import { INTRO, MEDIA, seconds } from '$lib/motion/tokens';

const STORAGE_KEY = 'ao:intro-seen';
const PLAYING_CLASS = 'intro';
const OPEN_CLASS = 'intro-open';
const REVEAL_EVENT = 'intro:reveal';

const INTRO_HOLD_PROPERTY = '--intro-hold';

export const introBootScript = `(() => {
	try {
		if (sessionStorage.getItem(${JSON.stringify(STORAGE_KEY)})) return;
		if (matchMedia(${JSON.stringify(MEDIA.reducedMotion)}).matches) return;
		sessionStorage.setItem(${JSON.stringify(STORAGE_KEY)}, '1');
		const root = document.documentElement;
		root.classList.add(${JSON.stringify(PLAYING_CLASS)});
		root.style.setProperty(${JSON.stringify(INTRO_HOLD_PROPERTY)}, ${JSON.stringify(seconds(INTRO.shutterAt))});
	} catch {}
})();`;

const root = () => document.documentElement;

export function isIntroPlaying(): boolean {
	return root().classList.contains(PLAYING_CLASS);
}

export function isIntroCovering(): boolean {
	return isIntroPlaying() && !root().classList.contains(OPEN_CLASS);
}

export function revealIntro(): void {
	if (!isIntroCovering()) return;
	root().classList.add(OPEN_CLASS);
	window.dispatchEvent(new Event(REVEAL_EVENT));
}

export function whenIntroRevealed(): Promise<void> {
	if (!isIntroCovering()) return Promise.resolve();
	return new Promise((resolve) => {
		window.addEventListener(REVEAL_EVENT, () => resolve(), { once: true });
	});
}

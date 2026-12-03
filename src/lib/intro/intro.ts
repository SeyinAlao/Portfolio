import { INTRO, seconds } from '$lib/motion/tokens';
import { CAPABLE_CLASS, capabilityProbeSource } from '$lib/utils/browser';

const STORAGE_KEY = 'ao:intro-seen';
const PLAYING_CLASS = 'intro';
const SKIP_CLASS = 'intro-skip';
const OPEN_CLASS = 'intro-open';
const REVEAL_EVENT = 'intro:reveal';
const HOLD_PROPERTY = '--intro-hold';

const json = JSON.stringify;

export const bootScript = `(() => {
	try {
		if (!(${capabilityProbeSource()})) return;
		const root = document.documentElement;
		root.classList.add(${json(CAPABLE_CLASS)});
		if (sessionStorage.getItem(${json(STORAGE_KEY)})) return;
		sessionStorage.setItem(${json(STORAGE_KEY)}, '1');
		root.classList.add(${json(PLAYING_CLASS)});
		root.style.setProperty(${json(HOLD_PROPERTY)}, ${json(seconds(INTRO.shutterAt))});
		const deadline = performance.now() + ${INTRO.shutterAt * 1000};
		const skip = () => {
			if (performance.now() < deadline) root.classList.add(${json(SKIP_CLASS)});
		};
		addEventListener('keydown', skip, { once: true, capture: true });
		addEventListener('pointerdown', skip, { once: true, capture: true });
	} catch {}
})();`;

const root = () => document.documentElement;

export function isIntroPlaying(): boolean {
	return root().classList.contains(PLAYING_CLASS);
}

export function isIntroSkipped(): boolean {
	return root().classList.contains(SKIP_CLASS);
}

export function isIntroCovering(): boolean {
	return isIntroPlaying() && !root().classList.contains(OPEN_CLASS);
}

export function skipIntro(): void {
	if (isIntroCovering()) root().classList.add(SKIP_CLASS);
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

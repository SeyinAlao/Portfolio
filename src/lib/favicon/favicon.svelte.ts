import type { Attachment } from 'svelte/attachments';
import { prefersReducedMotion } from 'svelte/motion';
import litIcon from '$lib/assets/favicon.svg';
import { SWITCH_ON_MS, faviconHref, switchOnLevel } from './favicon';

const LEVEL_STEPS = 40;
const AWAY_LEVEL = 0.2;

class AnimatedFavicon {
	href = $state(litIcon);
	readonly #frames = new Map<number, string>();

	/** Switches the picture light on when the page opens or the tab comes back, and dims it while the tab is away. */
	readonly attach: Attachment = () => {
		let frame = 0;

		const show = (level: number) => {
			const step = Math.round(level * LEVEL_STEPS);
			if (step === LEVEL_STEPS) {
				this.href = litIcon;
				return;
			}
			let href = this.#frames.get(step);
			if (!href) {
				href = faviconHref(step / LEVEL_STEPS);
				this.#frames.set(step, href);
			}
			this.href = href;
		};

		const switchOn = () => {
			cancelAnimationFrame(frame);
			if (prefersReducedMotion.current) return show(1);

			const start = performance.now();
			const tick = (now: number) => {
				const elapsed = now - start;
				show(switchOnLevel(elapsed));
				if (elapsed < SWITCH_ON_MS) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		};

		const onVisibilityChange = () => {
			if (document.hidden) {
				cancelAnimationFrame(frame);
				show(AWAY_LEVEL);
			} else {
				switchOn();
			}
		};

		switchOn();
		document.addEventListener('visibilitychange', onVisibilityChange);

		return () => {
			cancelAnimationFrame(frame);
			document.removeEventListener('visibilitychange', onVisibilityChange);
			this.href = litIcon;
		};
	};
}

export const favicon = new AnimatedFavicon();

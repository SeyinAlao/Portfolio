import { prefersReducedMotion, writeStorage } from '$lib/utils/browser';
import { DARK_CLASS, THEME_STORAGE_KEY, type Theme } from './theme';

const REVEAL_DURATION_MS = 400;
const REVEAL_EASING = 'cubic-bezier(0.23, 1, 0.32, 1)';

class ThemeController {
	current = $state<Theme>('light');

	sync(): void {
		this.current = document.documentElement.classList.contains(DARK_CLASS) ? 'dark' : 'light';
	}

	toggle(origin: HTMLElement): void {
		const next: Theme = this.current === 'dark' ? 'light' : 'dark';
		const apply = () => {
			document.documentElement.classList.toggle(DARK_CLASS, next === 'dark');
			this.current = next;
		};
		writeStorage(() => localStorage, THEME_STORAGE_KEY, next);

		if (!document.startViewTransition || prefersReducedMotion()) {
			apply();
			return;
		}

		const { left, top, width, height } = origin.getBoundingClientRect();
		const x = left + width / 2;
		const y = top + height / 2;
		const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

		document.startViewTransition(apply).ready.then(() => {
			document.documentElement.animate(
				{ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
				{
					duration: REVEAL_DURATION_MS,
					easing: REVEAL_EASING,
					pseudoElement: '::view-transition-new(root)'
				}
			);
		});
	}
}

export const theme = new ThemeController();

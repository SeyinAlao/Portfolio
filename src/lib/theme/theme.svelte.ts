import { prefersReducedMotion } from 'svelte/motion';
import { MEDIA } from '$lib/utils/media';
import { readStorage, removeStorage, writeStorage } from '$lib/utils/storage';
import { DARK_CLASS, THEME_STORAGE_KEY, isTheme, type Theme, type ThemePreference } from './theme';

const REVEAL_DURATION_MS = 400;
const REVEAL_EASING = 'cubic-bezier(0.23, 1, 0.32, 1)';

function systemTheme(): Theme {
	return window.matchMedia(MEDIA.prefersDark).matches ? 'dark' : 'light';
}

class ThemeController {
	current = $state<Theme>('light');
	preference = $state<ThemePreference>('system');
	#watchingSystem = false;

	sync(): void {
		const saved = readStorage(THEME_STORAGE_KEY);
		this.preference = isTheme(saved) ? saved : 'system';
		this.current = document.documentElement.classList.contains(DARK_CLASS) ? 'dark' : 'light';
		this.#watchSystem();
	}

	toggle(origin: HTMLElement): void {
		this.set(this.current === 'dark' ? 'light' : 'dark', origin);
	}

	set(preference: ThemePreference, origin?: HTMLElement): void {
		this.preference = preference;
		if (preference === 'system') removeStorage(THEME_STORAGE_KEY);
		else writeStorage(THEME_STORAGE_KEY, preference);

		this.#show(preference === 'system' ? systemTheme() : preference, origin);
	}

	#watchSystem(): void {
		if (this.#watchingSystem) return;
		this.#watchingSystem = true;
		window.matchMedia(MEDIA.prefersDark).addEventListener('change', () => {
			if (this.preference === 'system') this.#show(systemTheme());
		});
	}

	#show(next: Theme, origin?: HTMLElement): void {
		if (next === this.current) return;
		const apply = () => {
			document.documentElement.classList.toggle(DARK_CLASS, next === 'dark');
			this.current = next;
		};

		if (!origin || !document.startViewTransition || prefersReducedMotion.current) {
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

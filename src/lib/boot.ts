import { DARK_CLASS, THEME_STORAGE_KEY } from '$lib/theme/theme';
import { MEDIA } from '$lib/utils/media';

export const MOTION_CLASS = 'motion';

const json = JSON.stringify;

/** Runs inline before first paint, so the theme and motion classes never flash or shift layout. */
export const bootScript = `(() => {
	const root = document.documentElement;
	try {
		const saved = localStorage.getItem(${json(THEME_STORAGE_KEY)});
		const dark = saved === 'light' || saved === 'dark' ? saved === 'dark' : matchMedia(${json(MEDIA.prefersDark)}).matches;
		root.classList.toggle(${json(DARK_CLASS)}, dark);
	} catch {}
	try {
		if (matchMedia(${json(MEDIA.motionAllowed)}).matches) root.classList.add(${json(MOTION_CLASS)});
	} catch {}
})();`;

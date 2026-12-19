import { MEDIA } from '$lib/motion/tokens';
import { DARK_CLASS, THEME_STORAGE_KEY } from '$lib/theme/theme';
import { MOTION_CLASS } from '$lib/utils/browser';

const json = JSON.stringify;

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

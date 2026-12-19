import { MEDIA } from '$lib/motion/tokens';
import { THEME_STORAGE_KEY, DARK_CLASS } from '$lib/theme/theme';
import { CAPABLE_CLASS, MOTION_CLASS, capabilityProbeSource } from '$lib/utils/browser';

const json = JSON.stringify;

export const bootScript = `(() => {
	const root = document.documentElement;
	try {
		const saved = localStorage.getItem(${json(THEME_STORAGE_KEY)});
		const dark = saved ? saved === 'dark' : matchMedia(${json(MEDIA.prefersDark)}).matches;
		root.classList.toggle(${json(DARK_CLASS)}, dark);
	} catch {}
	try {
		if (matchMedia(${json(MEDIA.motionAllowed)}).matches) root.classList.add(${json(MOTION_CLASS)});
		if (${capabilityProbeSource()}) root.classList.add(${json(CAPABLE_CLASS)});
	} catch {}
})();`;

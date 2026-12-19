export const MEDIA = {
	reducedMotion: '(prefers-reduced-motion: reduce)',
	motionAllowed: '(prefers-reduced-motion: no-preference)',
	wide: '(min-width: 48rem)',
	prefersDark: '(prefers-color-scheme: dark)',
	finePointer: '(hover: hover) and (pointer: fine)',
	capable: '(pointer: fine) and (min-width: 768px)',
	galleryWall: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)'
} as const;

export const EASE = {
	out: 'expo.out',
	none: 'none'
} as const;

export const IDLE_TIMEOUT_MS = 800;

export const GALLERY = {
	scrub: 0.6,
	parallaxPercent: 4,
	spotlightStart: 'center 95%',
	spotlightEnd: 'center 5%'
} as const;

export const CONTACT_SHEET = {
	duration: 0.9,
	offsetPercent: -6,
	compactOffsetPercent: 8,
	contentDelay: 0.15,
	start: 'top 85%'
} as const;

export const SOUND = {
	volume: 0.35,
	fadeIn: 1.2,
	fadeOut: 0.4
} as const;

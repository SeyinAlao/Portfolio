export const MEDIA = {
	reducedMotion: '(prefers-reduced-motion: reduce)',
	motionAllowed: '(prefers-reduced-motion: no-preference)',
	wide: '(min-width: 48rem)',
	heroScene: '(pointer: fine) and (min-width: 768px)',
	galleryWall: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)'
} as const;

export const EASE = {
	out: 'expo.out',
	none: 'none'
} as const;

export const INTRO = {
	typeStart: 0.2,
	typeStep: 0.04,
	shutterAt: 1.1,
	shutterDuration: 0.6,
	skipDuration: 0.35,
	framesPerSecond: 25,
	secondsOnReel: 10
} as const;

export const ENTRANCE = {
	meta: 0.2,
	stack: 0.35,
	footer: 0.6
} as const;

export const HERO_REVEAL = {
	duration: 0.9,
	stagger: 0.1,
	headingOffsetPercent: 30,
	taglineDelay: 0.3
} as const;

export const IDLE_TIMEOUT_MS = 800;

export const DEVELOP = {
	duration: 1.8,
	stagger: 0.22,
	crossfade: 0.5,
	sceneTimeout: 3
} as const;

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

export const seconds = (value: number): string => `${value}s`;

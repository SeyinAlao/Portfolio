export const MEDIA = {
	reducedMotion: '(prefers-reduced-motion: reduce)',
	motionAllowed: '(prefers-reduced-motion: no-preference)',
	wide: '(min-width: 48rem)',
	heroTextReveal: '(min-width: 48rem) and (prefers-reduced-motion: no-preference)',
	heroScene: '(pointer: fine) and (min-width: 768px)',
	galleryWall: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)'
} as const;

export const EASE = {
	out: 'expo.out',
	inOut: 'power2.inOut',
	none: 'none'
} as const;

export const INTRO = {
	typeStart: 0.2,
	typeStep: 0.04,
	typeFade: 0.08,
	shutterAt: 1.1,
	shutterDuration: 0.6,
	skipDuration: 0.35,
	framesPerSecond: 25
} as const;

export const ENTRANCE = {
	meta: 0.2,
	stack: 0.35,
	footer: 0.6
} as const;

export const HERO_REVEAL = {
	charDuration: 0.9,
	charStagger: 0.028,
	charOffsetPercent: 70,
	lineDuration: 0.8,
	lineStagger: 0.08,
	lineDelay: 0.25
} as const;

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

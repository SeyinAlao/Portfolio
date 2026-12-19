export const MEDIA = {
	reducedMotion: '(prefers-reduced-motion: reduce)',
	motionAllowed: '(prefers-reduced-motion: no-preference)',
	prefersDark: '(prefers-color-scheme: dark)',
	finePointer: '(hover: hover) and (pointer: fine)'
} as const;

export const SOUND = {
	volume: 0.35,
	fadeIn: 1.2,
	fadeOut: 0.4
} as const;

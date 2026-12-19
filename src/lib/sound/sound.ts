export type SoundPreference = 'on' | 'off';

export const SOUND_STORAGE_KEY = 'ao:sound';

/** Quiet until a visitor asks for it, so the first click in an open office makes no noise. */
export const DEFAULT_SOUND: SoundPreference = 'off';

export const CLICKABLE_SELECTOR = [
	'a[href]',
	'button:not(:disabled)',
	'summary',
	'label',
	'select',
	'[role="button"]',
	'[role="tab"]',
	'[role="switch"]',
	'input[type="checkbox"]',
	'input[type="radio"]',
	'input[type="submit"]',
	'input[type="button"]'
].join(', ');

export function isSoundPreference(value: string | null): value is SoundPreference {
	return value === 'on' || value === 'off';
}

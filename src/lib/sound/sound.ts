export type SoundPreference = 'on' | 'off';

export const SOUND_STORAGE_KEY = 'ao:sound';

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

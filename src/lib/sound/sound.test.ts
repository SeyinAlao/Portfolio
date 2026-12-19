import { describe, expect, it } from 'vitest';
import { isSoundPreference } from './sound';

describe('isSoundPreference', () => {
	it.each(['on', 'off'])('accepts %s', (value) => {
		expect(isSoundPreference(value)).toBe(true);
	});

	it.each([null, '', 'true', 'muted'])('rejects %s', (value) => {
		expect(isSoundPreference(value)).toBe(false);
	});
});

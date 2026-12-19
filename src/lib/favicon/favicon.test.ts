import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SWITCH_ON_MS, faviconHref, faviconSvg, switchOnLevel } from './favicon';

describe('faviconSvg', () => {
	it('matches the static icon when fully lit', () => {
		const staticIcon = readFileSync(new URL('../assets/favicon.svg', import.meta.url), 'utf8');
		expect(staticIcon.trim()).toBe(faviconSvg(1));
	});

	it('clamps the light level', () => {
		expect(faviconSvg(-1)).toBe(faviconSvg(0));
		expect(faviconSvg(2)).toBe(faviconSvg(1));
	});

	it('dims the picture as the light goes down', () => {
		expect(faviconSvg(0)).not.toBe(faviconSvg(1));
		expect(faviconSvg(0)).toContain('stop-opacity="0.000"');
	});

	it('encodes a data URL a link element can use', () => {
		expect(faviconHref(1)).toMatch(/^data:image\/svg\+xml,%3Csvg/);
	});
});

describe('switchOnLevel', () => {
	it('starts dark and ends fully lit', () => {
		expect(switchOnLevel(0)).toBe(0);
		expect(switchOnLevel(SWITCH_ON_MS)).toBe(1);
		expect(switchOnLevel(SWITCH_ON_MS * 2)).toBe(1);
	});

	it('flickers before it settles', () => {
		expect(switchOnLevel(90)).toBeGreaterThan(switchOnLevel(170));
	});

	it('stays within the light range', () => {
		for (let ms = 0; ms <= SWITCH_ON_MS; ms += 10) {
			const level = switchOnLevel(ms);
			expect(level).toBeGreaterThanOrEqual(0);
			expect(level).toBeLessThanOrEqual(1);
		}
	});
});

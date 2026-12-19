import { describe, expect, it } from 'vitest';
import vercelConfig from '../../../vercel.json';
import { SITE_URL, absoluteUrl } from './site';

describe('site address', () => {
	it('builds absolute links on the canonical domain', () => {
		expect(absoluteUrl('/og.jpg')).toBe(`${SITE_URL}/og.jpg`);
		expect(new URL(SITE_URL).pathname).toBe('/');
	});

	it('sends every old host to the canonical domain, keeping the path', () => {
		expect(vercelConfig.redirects.length).toBeGreaterThan(0);
		for (const redirect of vercelConfig.redirects) {
			expect(redirect.destination).toBe(`${SITE_URL}/$1`);
			expect(redirect.permanent).toBe(true);
			expect(redirect.has.every(({ type }) => type === 'host')).toBe(true);
		}
	});
});

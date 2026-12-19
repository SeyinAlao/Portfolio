import { describe, expect, it, vi } from 'vitest';
import { verifyChallenge } from './turnstile';

const check = { token: 'token', secret: 'secret', remoteIp: '203.0.113.7' };

const replyWith = (body: unknown, status = 200) =>
	vi.fn<typeof fetch>(async () => Response.json(body, { status }));

describe('verifyChallenge', () => {
	it('sends the token, secret and visitor address to Cloudflare', async () => {
		const fetcher = replyWith({ success: true });
		await verifyChallenge(check, fetcher);

		const [url, init] = fetcher.mock.calls[0];
		expect(url).toBe('https://challenges.cloudflare.com/turnstile/v0/siteverify');
		expect(JSON.parse(String(init?.body))).toEqual({
			secret: 'secret',
			response: 'token',
			remoteip: '203.0.113.7'
		});
	});

	it('passes only when Cloudflare says the token is good', async () => {
		expect(await verifyChallenge(check, replyWith({ success: true }))).toBe(true);
		expect(
			await verifyChallenge(
				check,
				replyWith({ success: false, 'error-codes': ['timeout-or-duplicate'] })
			)
		).toBe(false);
	});

	it('fails on an error status or an unexpected reply', async () => {
		expect(await verifyChallenge(check, replyWith({ success: true }, 500))).toBe(false);
		expect(await verifyChallenge(check, replyWith({ success: 'yes' }))).toBe(false);
	});
});

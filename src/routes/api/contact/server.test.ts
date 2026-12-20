import type { RequestEvent } from '@sveltejs/kit';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { sendContactEmail } from '$lib/server/contact-mailer';
import { verifyChallenge } from '$lib/server/turnstile';
import { POST } from './+server';

vi.mock('$env/dynamic/private', () => ({
	env: {
		RESEND_API_KEY: 're_test',
		CONTACT_TO_EMAIL: 'inbox@example.com',
		TURNSTILE_SECRET_KEY: 'secret'
	}
}));
vi.mock('$lib/server/contact-mailer', () => ({
	DEFAULT_FROM: 'Portfolio <contact@send.seyinalao.dev>',
	sendContactEmail: vi.fn(async () => true)
}));
vi.mock('$lib/server/turnstile', () => ({ verifyChallenge: vi.fn(async () => true) }));

const FILLED_FOR_MS = 10_000;

const validBody = () => ({
	name: 'Ada',
	email: 'ada@example.com',
	message: 'I have a contract for you.',
	company: '',
	startedAt: Date.now() - FILLED_FOR_MS,
	challengeToken: 'token'
});

function post(body: unknown, contentType = 'application/json') {
	const request = new Request('https://seyinalao.dev/api/contact', {
		method: 'POST',
		headers: { 'content-type': contentType },
		body: typeof body === 'string' ? body : JSON.stringify(body)
	});
	const event = { request, getClientAddress: () => '203.0.113.7' };
	return POST(event as unknown as RequestEvent<Record<string, never>, '/api/contact'>);
}

beforeEach(() => {
	vi.mocked(sendContactEmail).mockClear();
	vi.mocked(verifyChallenge).mockClear().mockResolvedValue(true);
});

describe('POST /api/contact', () => {
	it('sends a message that passes every check', async () => {
		const response = await post(validBody());
		expect(response.status).toBe(200);
		expect(verifyChallenge).toHaveBeenCalledWith({
			token: 'token',
			secret: 'secret',
			remoteIp: '203.0.113.7'
		});
		expect(sendContactEmail).toHaveBeenCalledWith(expect.anything(), {
			apiKey: 're_test',
			to: 'inbox@example.com',
			from: 'Portfolio <contact@send.seyinalao.dev>'
		});
	});

	it('refuses a request without a challenge token, however it is timed', async () => {
		const forged: Partial<ReturnType<typeof validBody>> = validBody();
		delete forged.challengeToken;
		expect((await post(forged)).status).toBe(400);
		expect(sendContactEmail).not.toHaveBeenCalled();
	});

	it('refuses a token Cloudflare rejects, so a script cannot reach the inbox', async () => {
		vi.mocked(verifyChallenge).mockResolvedValue(false);
		const response = await post(validBody());
		expect(response.status).toBe(403);
		expect(await response.json()).toEqual({ ok: false, error: 'challenge_failed' });
		expect(sendContactEmail).not.toHaveBeenCalled();
	});

	it('fails closed when Cloudflare cannot be reached', async () => {
		vi.mocked(verifyChallenge).mockRejectedValue(new Error('network'));
		expect((await post(validBody())).status).toBe(403);
		expect(sendContactEmail).not.toHaveBeenCalled();
	});

	it('refuses anything that is not JSON', async () => {
		expect((await post(JSON.stringify(validBody()), 'text/plain')).status).toBe(415);
	});

	it('quietly drops a filled honeypot before spending a challenge check', async () => {
		const response = await post({ ...validBody(), company: 'Acme' });
		expect(response.status).toBe(200);
		expect(verifyChallenge).not.toHaveBeenCalled();
		expect(sendContactEmail).not.toHaveBeenCalled();
	});

	it('reports field errors without checking the challenge', async () => {
		const response = await post({ ...validBody(), email: 'not-an-email' });
		expect(response.status).toBe(422);
		expect(verifyChallenge).not.toHaveBeenCalled();
	});

	it('never lets a response be cached', async () => {
		expect((await post(validBody())).headers.get('cache-control')).toBe('no-store');
	});
});

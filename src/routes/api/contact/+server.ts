import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { CONTACT_LIMITS } from '$lib/contact/limits';
import { isLikelySpam, parseContactRequest } from '$lib/contact/schema';
import type { ContactResponse } from '$lib/contact/types';
import { DEFAULT_FROM, sendContactEmail } from '$lib/server/contact-mailer';
import { isJsonRequest, readJson } from '$lib/server/read-json';
import { verifyChallenge } from '$lib/server/turnstile';
import type { RequestHandler } from './$types';

export const prerender = false;

const respond = (body: ContactResponse, status = 200) =>
	json(body, { status, headers: { 'cache-control': 'no-store' } });

export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	if (!isJsonRequest(request)) return respond({ ok: false, error: 'bad_request' }, 415);

	const payload = await readJson(request, CONTACT_LIMITS.maxBodyBytes);
	if (payload === undefined) return respond({ ok: false, error: 'bad_request' }, 400);

	const parsed = parseContactRequest(payload);
	if (!parsed.success) {
		return Object.keys(parsed.fieldErrors).length > 0
			? respond({ ok: false, error: 'invalid', fieldErrors: parsed.fieldErrors }, 422)
			: respond({ ok: false, error: 'bad_request' }, 400);
	}

	const { company, startedAt, challengeToken, ...fields } = parsed.data;
	if (isLikelySpam({ company, startedAt })) return respond({ ok: true });

	const { RESEND_API_KEY: apiKey, CONTACT_TO_EMAIL: to, TURNSTILE_SECRET_KEY: secret } = env;
	if (!apiKey || !to || !secret) {
		console.error(
			'Contact form is missing RESEND_API_KEY, CONTACT_TO_EMAIL or TURNSTILE_SECRET_KEY'
		);
		return respond({ ok: false, error: 'unavailable' }, 503);
	}

	const isPerson = await verifyChallenge({
		token: challengeToken,
		secret,
		remoteIp: getClientAddress()
	}).catch((error: unknown) => {
		console.error('Turnstile check failed', error instanceof Error ? error.name : 'unknown');
		return false;
	});
	if (!isPerson) return respond({ ok: false, error: 'challenge_failed' }, 403);

	try {
		const from = env.CONTACT_FROM_EMAIL || DEFAULT_FROM;
		const sent = await sendContactEmail(fields, { apiKey, to, from });
		return sent ? respond({ ok: true }) : respond({ ok: false, error: 'send_failed' }, 502);
	} catch (error) {
		console.error('Contact email failed', error instanceof Error ? error.name : 'unknown');
		return respond({ ok: false, error: 'send_failed' }, 502);
	}
};

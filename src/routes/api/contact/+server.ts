import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { CONTACT_LIMITS } from '$lib/contact/limits';
import { isLikelySpam, parseContactRequest } from '$lib/contact/schema';
import type { ContactResponse } from '$lib/contact/types';
import { sendContactEmail } from '$lib/server/contact-mailer';
import { readJson } from '$lib/server/read-json';
import type { RequestHandler } from './$types';

export const prerender = false;

const respond = (body: ContactResponse, status = 200) => json(body, { status });

export const POST: RequestHandler = async ({ request }) => {
	const payload = await readJson(request, CONTACT_LIMITS.maxBodyBytes);
	if (payload === undefined) return respond({ ok: false, error: 'bad_request' }, 400);

	const parsed = parseContactRequest(payload);
	if (!parsed.success) {
		return respond({ ok: false, error: 'invalid', fieldErrors: parsed.fieldErrors }, 422);
	}

	const { company, startedAt, ...fields } = parsed.data;
	if (isLikelySpam({ company, startedAt })) return respond({ ok: true });

	const apiKey = env.RESEND_API_KEY;
	const to = env.CONTACT_TO_EMAIL;
	if (!apiKey || !to) {
		console.error('Contact form is missing RESEND_API_KEY or CONTACT_TO_EMAIL');
		return respond({ ok: false, error: 'unavailable' }, 503);
	}

	try {
		const sent = await sendContactEmail(fields, { apiKey, to });
		return sent ? respond({ ok: true }) : respond({ ok: false, error: 'send_failed' }, 502);
	} catch (error) {
		console.error('Contact email failed', error instanceof Error ? error.name : 'unknown');
		return respond({ ok: false, error: 'send_failed' }, 502);
	}
};

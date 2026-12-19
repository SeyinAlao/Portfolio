import { json } from '@sveltejs/kit';
import { looksAutomated } from '$lib/forms/bot-check';
import { GUESTBOOK_LIMITS } from '$lib/guestbook/limits';
import { parseSignatureRequest } from '$lib/guestbook/schema';
import type { GuestbookEntry, ShelfResponse, SignatureResponse } from '$lib/guestbook/types';
import {
	noticeMailer,
	openGuestbook,
	sendSignatureNotice,
	type Guestbook
} from '$lib/server/guestbook';
import { readJson } from '$lib/server/read-json';
import type { RequestHandler } from './$types';

export const prerender = false;

const SHELF_CACHE = 'public, max-age=0, s-maxage=30, stale-while-revalidate=300';

const respond = (body: SignatureResponse, status = 200) => json(body, { status });

async function notify(book: Guestbook, entry: GuestbookEntry, origin: string): Promise<void> {
	const mailer = noticeMailer();
	if (!mailer) return;
	try {
		await sendSignatureNotice(entry, await book.hideLink(origin, entry.id), mailer);
	} catch (error) {
		console.error('Guestbook notice failed', error instanceof Error ? error.message : 'unknown');
	}
}

export const GET: RequestHandler = async () => {
	const book = openGuestbook();
	const headers = { 'cache-control': SHELF_CACHE };
	if (!book) return json({ open: false } satisfies ShelfResponse, { headers });

	try {
		const entries = await book.latest();
		return json({ open: true, entries } satisfies ShelfResponse, { headers });
	} catch (error) {
		console.error('Guestbook read failed', error instanceof Error ? error.name : 'unknown');
		return json({ error: 'unavailable' }, { status: 503 });
	}
};

export const POST: RequestHandler = async ({ request, url, getClientAddress }) => {
	const payload = await readJson(request, GUESTBOOK_LIMITS.maxBodyBytes);
	if (payload === undefined) return respond({ ok: false, error: 'bad_request' }, 400);

	const parsed = parseSignatureRequest(payload);
	if (!parsed.success) {
		return respond({ ok: false, error: 'invalid', fieldErrors: parsed.fieldErrors }, 422);
	}

	const { website, startedAt, ...fields } = parsed.data;
	if (looksAutomated({ honeypot: website, startedAt }, GUESTBOOK_LIMITS.minFillMs)) {
		const decoy = { id: crypto.randomUUID(), ...fields, signedAt: new Date().toISOString() };
		return respond({ ok: true, entry: decoy }, 201);
	}

	const book = openGuestbook();
	if (!book) return respond({ ok: false, error: 'closed' }, 503);

	try {
		const outcome = await book.sign(fields, getClientAddress());
		if (!outcome.ok) return respond({ ok: false, error: 'rate_limited' }, 429);
		await notify(book, outcome.entry, url.origin);
		return respond({ ok: true, entry: outcome.entry }, 201);
	} catch (error) {
		console.error('Guestbook write failed', error instanceof Error ? error.name : 'unknown');
		return respond({ ok: false, error: 'unavailable' }, 503);
	}
};

import { Redis } from '@upstash/redis';
import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import type { MailerConfig } from '$lib/server/contact-mailer';
import { createGuestbook, type Guestbook } from './guestbook';
import { createMemoryStore } from './memory-store';
import { createRedisStore } from './redis-store';
import type { GuestbookStore } from './store';

export type { Guestbook } from './guestbook';
export { sendSignatureNotice } from './notify';

let book: Guestbook | null | undefined;

function connectStore(): GuestbookStore | null {
	const url = env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL;
	const token = env.UPSTASH_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN;
	if (url && token) {
		return createRedisStore(new Redis({ url, token, automaticDeserialization: false }));
	}
	return dev ? createMemoryStore() : null;
}

/** The guestbook, or null when no store is configured (the book is shown as closed). */
export function openGuestbook(): Guestbook | null {
	if (book === undefined) {
		const store = connectStore();
		book = store ? createGuestbook({ store }) : null;
	}
	return book;
}

export function noticeMailer(): MailerConfig | null {
	const apiKey = env.RESEND_API_KEY;
	const to = env.CONTACT_TO_EMAIL;
	return apiKey && to ? { apiKey, to } : null;
}

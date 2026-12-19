export const GUESTBOOK_ENDPOINT = '/api/guestbook';

export const GUESTBOOK_FIELDS = ['name', 'from', 'note'] as const;

export type GuestbookField = (typeof GUESTBOOK_FIELDS)[number];

export type GuestbookFieldErrors = Partial<Record<GuestbookField, string>>;

export interface GuestbookEntry {
	id: string;
	name: string;
	from: string;
	note: string;
	signedAt: string;
}

export interface SignatureRequest {
	name: string;
	from: string;
	note: string;
	website: string;
	startedAt: number;
}

export type ShelfResponse = { open: true; entries: GuestbookEntry[] } | { open: false };

export type SignatureErrorCode =
	| 'invalid'
	| 'bad_request'
	| 'rate_limited'
	| 'closed'
	| 'unavailable';

export type SignatureResponse =
	| { ok: true; entry: GuestbookEntry }
	| { ok: false; error: 'invalid'; fieldErrors: GuestbookFieldErrors }
	| { ok: false; error: Exclude<SignatureErrorCode, 'invalid'> };

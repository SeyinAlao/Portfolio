export const CONTACT_ENDPOINT = '/api/contact';

export const CONTACT_FIELDS = ['name', 'email', 'message'] as const;

export type ContactField = (typeof CONTACT_FIELDS)[number];

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export interface ContactRequest {
	name: string;
	email: string;
	message: string;
	company: string;
	startedAt: number;
	challengeToken: string;
}

export type ContactErrorCode =
	| 'invalid'
	| 'bad_request'
	| 'challenge_failed'
	| 'unavailable'
	| 'send_failed';

export type ContactResponse =
	| { ok: true }
	| { ok: false; error: 'invalid'; fieldErrors: ContactFieldErrors }
	| { ok: false; error: Exclude<ContactErrorCode, 'invalid'> };

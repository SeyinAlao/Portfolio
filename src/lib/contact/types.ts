export const CONTACT_ENDPOINT = '/api/contact';
export const CONTACT_FALLBACK_EMAIL = 'seyinalao@gmail.com';

export type ContactField = 'name' | 'email' | 'message';

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export interface ContactRequest {
	name: string;
	email: string;
	message: string;
	company: string;
	startedAt: number;
}

export type ContactErrorCode = 'invalid' | 'bad_request' | 'unavailable' | 'send_failed';

export type ContactResponse =
	| { ok: true }
	| { ok: false; error: 'invalid'; fieldErrors: ContactFieldErrors }
	| { ok: false; error: Exclude<ContactErrorCode, 'invalid'> };

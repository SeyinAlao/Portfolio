export const CONTACT_ENDPOINT = '/api/contact';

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

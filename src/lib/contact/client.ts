import { CONTACT_ENDPOINT, type ContactRequest, type ContactResponse } from './types';

const NETWORK_FAILURE: ContactResponse = { ok: false, error: 'send_failed' };

export async function submitContact(request: ContactRequest): Promise<ContactResponse> {
	try {
		const response = await fetch(CONTACT_ENDPOINT, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(request)
		});
		return (await response.json()) as ContactResponse;
	} catch {
		return NETWORK_FAILURE;
	}
}

import {
	GUESTBOOK_ENDPOINT,
	type ShelfResponse,
	type SignatureRequest,
	type SignatureResponse
} from './types';

const NETWORK_FAILURE: SignatureResponse = { ok: false, error: 'unavailable' };

export async function fetchShelf(): Promise<ShelfResponse | null> {
	try {
		const response = await fetch(GUESTBOOK_ENDPOINT);
		return response.ok ? ((await response.json()) as ShelfResponse) : null;
	} catch {
		return null;
	}
}

export async function submitSignature(request: SignatureRequest): Promise<SignatureResponse> {
	try {
		const response = await fetch(GUESTBOOK_ENDPOINT, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(request)
		});
		return (await response.json()) as SignatureResponse;
	} catch {
		return NETWORK_FAILURE;
	}
}

const encoder = new TextEncoder();

const importKey = (secret: string) =>
	crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, [
		'sign',
		'verify'
	]);

export function createSecret(): string {
	return Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');
}

export async function signMessage(secret: string, message: string): Promise<string> {
	const signature = await crypto.subtle.sign(
		'HMAC',
		await importKey(secret),
		encoder.encode(message)
	);
	return Buffer.from(signature).toString('base64url');
}

export async function verifyMessage(
	secret: string,
	message: string,
	signature: string
): Promise<boolean> {
	const bytes = new Uint8Array(Buffer.from(signature, 'base64url'));
	return crypto.subtle.verify('HMAC', await importKey(secret), bytes, encoder.encode(message));
}

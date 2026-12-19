import { describe, expect, it } from 'vitest';
import { createSecret, signMessage, verifyMessage } from './signing';

describe('signing', () => {
	const secret = createSecret();

	it('verifies its own signature', async () => {
		const signature = await signMessage(secret, 'hide:a1');
		expect(await verifyMessage(secret, 'hide:a1', signature)).toBe(true);
	});

	it('rejects a signature for another message, another key or no signature at all', async () => {
		const signature = await signMessage(secret, 'hide:a1');
		expect(await verifyMessage(secret, 'hide:a2', signature)).toBe(false);
		expect(await verifyMessage(createSecret(), 'hide:a1', signature)).toBe(false);
		expect(await verifyMessage(secret, 'hide:a1', 'not-a-signature')).toBe(false);
		expect(await verifyMessage(secret, 'hide:a1', '')).toBe(false);
	});

	it('makes a new random secret each time', () => {
		expect(createSecret()).not.toBe(createSecret());
	});
});

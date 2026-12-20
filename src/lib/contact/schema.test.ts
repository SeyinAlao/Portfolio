import { describe, expect, it } from 'vitest';
import { CONTACT_LIMITS } from './limits';
import { isLikelySpam, parseContactFields, parseContactRequest } from './schema';

const valid = {
	name: '  Ada  ',
	email: ' ada@example.com ',
	message: 'I have a contract for you.'
};

describe('parseContactFields', () => {
	it('trims and accepts a valid message', () => {
		expect(parseContactFields(valid)).toEqual({
			success: true,
			data: { name: 'Ada', email: 'ada@example.com', message: 'I have a contract for you.' }
		});
	});

	it('treats the name as optional', () => {
		const result = parseContactFields({ email: valid.email, message: valid.message });
		expect(result.success && result.data.name).toBe('');
	});

	it('reports one message per invalid field', () => {
		expect(parseContactFields({ name: '', email: 'not-an-email', message: 'hi' })).toEqual({
			success: false,
			fieldErrors: {
				email: 'Enter a valid email address, like name@example.com.',
				message: `Tell me a little more (at least ${CONTACT_LIMITS.messageMin} characters).`
			}
		});
	});
});

describe('parseContactRequest', () => {
	const signals = { company: '', startedAt: 1, challengeToken: 'token' };

	it('requires the timing field and challenge token the form adds', () => {
		expect(parseContactRequest({ ...valid, ...signals }).success).toBe(true);
		expect(parseContactRequest({ ...valid, ...signals, startedAt: undefined }).success).toBe(false);
		expect(parseContactRequest({ ...valid, ...signals, challengeToken: '' }).success).toBe(false);
	});

	it('rejects a challenge token longer than Cloudflare issues', () => {
		const challengeToken = 'x'.repeat(CONTACT_LIMITS.challengeTokenMax + 1);
		expect(parseContactRequest({ ...valid, ...signals, challengeToken }).success).toBe(false);
	});
});

describe('isLikelySpam', () => {
	const now = 1_000_000;

	it('flags a filled honeypot', () => {
		expect(isLikelySpam({ company: 'Acme', startedAt: 0 }, now)).toBe(true);
	});

	it('flags a form sent faster than a person can fill it', () => {
		expect(isLikelySpam({ company: '', startedAt: now - 500 }, now)).toBe(true);
	});

	it('lets a normal submission through', () => {
		expect(isLikelySpam({ company: '', startedAt: now - CONTACT_LIMITS.minFillMs }, now)).toBe(
			false
		);
	});
});

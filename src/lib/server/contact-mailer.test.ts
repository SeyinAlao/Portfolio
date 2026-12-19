import { describe, expect, it } from 'vitest';
import { composeContactEmail } from './contact-mailer';

describe('composeContactEmail', () => {
	it('keeps a visitor name from adding lines to the subject', () => {
		const { subject } = composeContactEmail({
			name: 'Ada\r\nBcc: someone@example.com',
			email: 'ada@example.com',
			message: 'I have a contract for you.'
		});
		expect(subject).toBe('Portfolio enquiry from Ada Bcc: someone@example.com');
	});

	it('marks the sender as unverified', () => {
		const { text } = composeContactEmail({
			name: '',
			email: 'ada@example.com',
			message: 'I have a contract for you.'
		});
		expect(text).toMatch(/^From: ada@example.com\n\nI have a contract for you\./);
		expect(text).toContain('neither is verified');
	});
});

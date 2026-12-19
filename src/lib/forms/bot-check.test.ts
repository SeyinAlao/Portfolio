import { describe, expect, it } from 'vitest';
import { looksAutomated } from './bot-check';

const MIN_FILL_MS = 3000;
const now = 1_000_000;

describe('looksAutomated', () => {
	it('flags a filled honeypot', () => {
		expect(looksAutomated({ honeypot: 'Acme', startedAt: 0 }, MIN_FILL_MS, now)).toBe(true);
	});

	it('flags a form sent faster than a person can fill it', () => {
		expect(looksAutomated({ honeypot: '', startedAt: now - 500 }, MIN_FILL_MS, now)).toBe(true);
	});

	it('flags a start time from the future', () => {
		expect(looksAutomated({ honeypot: '', startedAt: now + 60_000 }, MIN_FILL_MS, now)).toBe(true);
	});

	it('lets a normal submission through', () => {
		expect(looksAutomated({ honeypot: '', startedAt: now - MIN_FILL_MS }, MIN_FILL_MS, now)).toBe(
			false
		);
	});
});

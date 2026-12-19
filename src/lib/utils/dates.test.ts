import { describe, expect, it } from 'vitest';
import { formatMonth, formatPeriod, formatPublished, formatSigned, isoMonth } from './dates';

describe('dates', () => {
	it('formats a month and its machine-readable form', () => {
		expect(formatMonth({ year: 2026, month: 12 })).toBe('Dec 2026');
		expect(isoMonth({ year: 2026, month: 3 })).toBe('2026-03');
	});

	it('names the year once when a period stays within it', () => {
		expect(formatPeriod({ year: 2026, month: 1 }, { year: 2026, month: 7 })).toBe('Jan – Jul 2026');
	});

	it('names both years when a period crosses one', () => {
		expect(formatPeriod({ year: 2025, month: 9 }, { year: 2026, month: 4 })).toBe(
			'Sept 2025 – Apr 2026'
		);
	});

	it('marks an ongoing period as present', () => {
		expect(formatPeriod({ year: 2026, month: 9 })).toBe('Sept 2026 – Present');
	});

	it('formats a publication date without shifting it across time zones', () => {
		expect(formatPublished('2024-10-01')).toBe('Oct 2024');
	});

	it('dates a signature in Lagos time', () => {
		expect(formatSigned('2026-12-19T23:30:00.000Z')).toBe('20 Dec 2026');
	});
});

import { describe, expect, it } from 'vitest';
import { galleryHours, msUntilNextMinute } from './gallery-hours';

describe('galleryHours', () => {
	it('opens at 8am in Lagos', () => {
		expect(galleryHours(new Date('2026-12-19T07:00:00Z'))).toEqual({ open: true, time: '8:00am' });
	});

	it('is closed from 10pm in Lagos', () => {
		expect(galleryHours(new Date('2026-12-19T21:00:00Z'))).toEqual({
			open: false,
			time: '10:00pm'
		});
	});

	it('is closed before opening', () => {
		expect(galleryHours(new Date('2026-12-19T06:59:00Z')).open).toBe(false);
	});
});

describe('msUntilNextMinute', () => {
	it('counts down to the next whole minute', () => {
		expect(msUntilNextMinute(new Date('2026-12-19T07:00:45.500Z'))).toBe(14_500);
	});
});

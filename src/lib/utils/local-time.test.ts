import { describe, expect, it } from 'vitest';
import { localTime, msUntilNextMinute } from './local-time';

describe('localTime', () => {
	it('starts the day at 8am in Lagos', () => {
		expect(localTime(new Date('2026-12-19T07:00:00Z'))).toEqual({ daytime: true, time: '8:00am' });
	});

	it('ends the day at 10pm in Lagos', () => {
		expect(localTime(new Date('2026-12-19T21:00:00Z'))).toEqual({
			daytime: false,
			time: '10:00pm'
		});
	});

	it('is night before 8am', () => {
		expect(localTime(new Date('2026-12-19T06:59:00Z')).daytime).toBe(false);
	});
});

describe('msUntilNextMinute', () => {
	it('counts down to the next whole minute', () => {
		expect(msUntilNextMinute(new Date('2026-12-19T07:00:45.500Z'))).toBe(14_500);
	});
});

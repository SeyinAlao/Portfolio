import { describe, expect, it } from 'vitest';
import { GUESTBOOK_LIMITS } from './limits';
import {
	NO_LINKS_MESSAGE,
	containsLink,
	normaliseLine,
	parseEntry,
	parseSignatureFields,
	parseSignatureRequest
} from './schema';

describe('normaliseLine', () => {
	it('folds line breaks, tabs and invisible characters into single spaces', () => {
		expect(normaliseLine('  Lovely\n\n room,\tthe\u200B cord\u202E got me  ')).toBe(
			'Lovely room, the cord got me'
		);
	});
});

describe('containsLink', () => {
	it.each(['see https://spam.example', 'www.cheap.biz', 'buy at pills.xyz', 'grab it on shop.com'])(
		'catches %s',
		(value) => expect(containsLink(value)).toBe(true)
	);

	it.each(['Node.js all the way', 'seyinalao.dev is lovely', 'Lagos. Then Abuja.'])(
		'lets %s through',
		(value) => expect(containsLink(value)).toBe(false)
	);
});

describe('parseSignatureFields', () => {
	it('accepts a signature and treats the place as optional', () => {
		expect(parseSignatureFields({ name: ' Ada ', note: ' Loved the room. ' })).toEqual({
			success: true,
			data: { name: 'Ada', from: '', note: 'Loved the room.' }
		});
	});

	it('asks for a name and a note', () => {
		expect(parseSignatureFields({ name: '   ', from: '', note: '\n' })).toEqual({
			success: false,
			fieldErrors: { name: 'Add your name.', note: 'Write a short note.' }
		});
	});

	it('keeps each field within its limit', () => {
		const result = parseSignatureFields({
			name: 'a'.repeat(GUESTBOOK_LIMITS.nameMax + 1),
			from: 'b'.repeat(GUESTBOOK_LIMITS.fromMax + 1),
			note: 'c'.repeat(GUESTBOOK_LIMITS.noteMax + 1)
		});
		expect(result.success ? [] : Object.keys(result.fieldErrors)).toEqual(['name', 'from', 'note']);
	});

	it('turns links away from every field', () => {
		expect(
			parseSignatureFields({ name: 'Bot', from: 'www.x.io', note: 'Visit https://x.io' })
		).toEqual({
			success: false,
			fieldErrors: { from: NO_LINKS_MESSAGE, note: NO_LINKS_MESSAGE }
		});
	});
});

describe('parseSignatureRequest', () => {
	it('requires the timing field the form adds', () => {
		const fields = { name: 'Ada', note: 'Hello' };
		expect(parseSignatureRequest(fields).success).toBe(false);
		expect(parseSignatureRequest({ ...fields, startedAt: 1 }).success).toBe(true);
	});
});

describe('parseEntry', () => {
	const entry = {
		id: 'a1',
		name: 'Ada',
		from: 'Lagos',
		note: 'Hello',
		signedAt: '2026-12-19T10:00:00.000Z'
	};

	it('reads a stored entry and drops anything malformed', () => {
		expect(parseEntry(entry)).toEqual(entry);
		expect(parseEntry({ ...entry, signedAt: 'yesterday' })).toBeNull();
		expect(parseEntry(null)).toBeNull();
	});
});

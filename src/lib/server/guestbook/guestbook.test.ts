import { beforeEach, describe, expect, it } from 'vitest';
import { GUESTBOOK_LIMITS } from '$lib/guestbook/limits';
import { createGuestbook, HIDE_PATH, type Guestbook } from './guestbook';
import { createMemoryStore } from './memory-store';
import { BOOK_RULE, VISITOR_RULES } from './rate-limits';

const ORIGIN = 'https://seyinalao.dev';
const [burst] = VISITOR_RULES;

describe('guestbook', () => {
	let clock: number;
	let ids: number;
	let book: Guestbook;

	const note = (text = 'Loved the room.') => ({ name: 'Ada', from: 'Lagos', note: text });
	const pass = (seconds: number) => (clock += seconds * 1000);

	beforeEach(() => {
		clock = Date.UTC(2026, 11, 19, 9);
		ids = 0;
		const now = () => clock;
		book = createGuestbook({ store: createMemoryStore(now), now, newId: () => `e${++ids}` });
	});

	it('hangs a signature and lists the newest first', async () => {
		await book.sign(note('First'), '1.1.1.1');
		pass(60);
		const outcome = await book.sign(note('Second'), '2.2.2.2');

		expect(outcome).toEqual({
			ok: true,
			entry: { id: 'e2', ...note('Second'), signedAt: '2026-12-19T09:01:00.000Z' }
		});
		expect((await book.latest()).map((entry) => entry.note)).toEqual(['Second', 'First']);
	});

	it(`shows at most ${GUESTBOOK_LIMITS.shownEntries} signatures`, async () => {
		for (let i = 0; i <= GUESTBOOK_LIMITS.shownEntries; i++) {
			await book.sign(note(), `10.0.0.${i}`);
			pass(1);
		}
		expect(await book.latest()).toHaveLength(GUESTBOOK_LIMITS.shownEntries);
	});

	it('slows one visitor down without stopping anyone else', async () => {
		for (let i = 0; i < burst.limit; i++) {
			expect((await book.sign(note(), '1.1.1.1')).ok).toBe(true);
		}
		expect(await book.sign(note(), '1.1.1.1')).toEqual({ ok: false, reason: 'rate_limited' });
		expect((await book.sign(note(), '2.2.2.2')).ok).toBe(true);

		pass(burst.windowSeconds);
		expect((await book.sign(note(), '1.1.1.1')).ok).toBe(true);
	});

	it('closes the book for the day once it fills up', async () => {
		for (let i = 0; i < BOOK_RULE.limit; i++) {
			expect((await book.sign(note(), `10.0.${i >> 8}.${i & 255}`)).ok).toBe(true);
		}
		expect((await book.sign(note(), '9.9.9.9')).ok).toBe(false);

		pass(BOOK_RULE.windowSeconds);
		expect((await book.sign(note(), '9.9.9.9')).ok).toBe(true);
	});

	it('takes a note down only through its own signed link', async () => {
		const signed = await book.sign(note(), '1.1.1.1');
		if (!signed.ok) throw new Error('expected the note to hang');
		const { id } = signed.entry;

		const link = new URL(await book.hideLink(ORIGIN, id));
		expect(link.origin + link.pathname).toBe(ORIGIN + HIDE_PATH);
		expect(link.searchParams.get('note')).toBe(id);

		const signature = link.searchParams.get('sig') ?? '';
		expect(await book.canHide(id, signature)).toBe(true);
		expect(await book.canHide('e99', signature)).toBe(false);
		expect(await book.canHide('', signature)).toBe(false);

		expect(await book.hide(id)).toBe(true);
		expect(await book.latest()).toEqual([]);
		expect(await book.find(id)).toEqual(signed.entry);
	});
});

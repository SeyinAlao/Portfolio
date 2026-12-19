import { describe, expect, it } from 'vitest';
import { tokenizeHeadline } from './headline';

const timing = { wordStepMs: 10, restOffsetMs: 100 };

describe('tokenizeHeadline', () => {
	const { tokens, wordCount } = tokenizeHeadline(
		{ lead: 'Frontend engineer,', rest: 'hang it in a gallery.', marked: 'gallery' },
		timing
	);
	const words = tokens.filter((token) => token.kind === 'word');

	it('keeps the whitespace so the sentence reads and wraps as written', () => {
		expect(tokens.map((token) => token.text).join('')).toBe(
			'Frontend engineer, hang it in a gallery'
		);
		expect(wordCount).toBe(7);
	});

	it('tones the lead and the rest apart, with the rest entering after a pause', () => {
		expect(words.map((word) => [word.tone, word.delay])).toEqual([
			['lead', 0],
			['lead', 10],
			['rest', 120],
			['rest', 130],
			['rest', 140],
			['rest', 150],
			['rest', 160]
		]);
	});

	it('marks only the chosen word and keeps its punctuation outside the mark', () => {
		const marked = words.filter((word) => word.marked);
		expect(marked).toHaveLength(1);
		expect(marked[0]).toMatchObject({ text: 'gallery', trailing: '.' });
	});
});

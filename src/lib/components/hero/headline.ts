import type { Headline } from '$lib/types/content';

export type HeadlineToken =
	| { kind: 'space'; text: string }
	| {
			kind: 'word';
			text: string;
			trailing: string;
			marked: boolean;
			tone: 'lead' | 'rest';
			delay: number;
	  };

export interface HeadlineTiming {
	wordStepMs: number;
	restOffsetMs: number;
}

export interface TokenizedHeadline {
	tokens: readonly HeadlineToken[];
	wordCount: number;
}

/**
 * Splits the headline into words and the whitespace between them, so each word can enter on its own
 * delay while the sentence still wraps naturally. The marked word keeps its trailing punctuation apart.
 */
export function tokenizeHeadline(
	{ lead, rest, marked }: Headline,
	{ wordStepMs, restOffsetMs }: HeadlineTiming
): TokenizedHeadline {
	const leadWordCount = lead.split(/\s+/).length;
	let wordCount = 0;

	const tokens = `${lead} ${rest}`.split(/(\s+)/).map((text): HeadlineToken => {
		if (/^\s+$/.test(text)) return { kind: 'space', text };
		const index = wordCount++;
		const tone = index < leadWordCount ? 'lead' : 'rest';
		const isMarked = tone === 'rest' && text.startsWith(marked);
		return {
			kind: 'word',
			text: isMarked ? marked : text,
			trailing: isMarked ? text.slice(marked.length) : '',
			marked: isMarked,
			tone,
			delay: index * wordStepMs + (tone === 'rest' ? restOffsetMs : 0)
		};
	});

	return { tokens, wordCount };
}

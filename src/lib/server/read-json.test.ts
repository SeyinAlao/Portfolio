import { describe, expect, it } from 'vitest';
import { isJsonRequest, readJson } from './read-json';

const post = (body: BodyInit, headers: HeadersInit = {}) =>
	new Request('https://seyinalao.dev/api/contact', { method: 'POST', body, headers });

function streamOf(chunks: string[]): ReadableStream<Uint8Array> {
	const encoder = new TextEncoder();
	return new ReadableStream({
		start(controller) {
			for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
			controller.close();
		}
	});
}

describe('isJsonRequest', () => {
	it('accepts JSON with or without a charset', () => {
		expect(isJsonRequest(post('{}', { 'content-type': 'application/json' }))).toBe(true);
		expect(isJsonRequest(post('{}', { 'content-type': 'Application/JSON; charset=utf-8' }))).toBe(
			true
		);
	});

	it('refuses the content types a cross-site form can send', () => {
		expect(isJsonRequest(post('{}', { 'content-type': 'text/plain' }))).toBe(false);
		expect(isJsonRequest(post('{}'))).toBe(false);
	});
});

describe('readJson', () => {
	it('parses a body within the limit', async () => {
		expect(await readJson(post('{"a":1}'), 100)).toEqual({ a: 1 });
	});

	it('refuses a body whose declared length is over the limit', async () => {
		expect(await readJson(post('{}', { 'content-length': '101' }), 100)).toBeUndefined();
	});

	it('stops reading a streamed body once it passes the limit', async () => {
		const request = new Request('https://seyinalao.dev/api/contact', {
			method: 'POST',
			body: streamOf(['{"a":"', 'x'.repeat(80), 'x'.repeat(80), '"}']),
			duplex: 'half'
		} as RequestInit);
		expect(await readJson(request, 100)).toBeUndefined();
	});

	it('counts bytes, not characters', async () => {
		expect(await readJson(post(JSON.stringify('€'.repeat(30))), 60)).toBeUndefined();
	});

	it('returns undefined for malformed JSON', async () => {
		expect(await readJson(post('{'), 100)).toBeUndefined();
	});
});

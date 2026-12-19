import { describe, expect, it } from 'vitest';
import { LOOP_SOURCES, pickLoopSource } from './loop-source';

const support =
	(answers: Record<string, CanPlayTypeResult>) =>
	(type: string): CanPlayTypeResult =>
		answers[type.split(';')[0]] ?? '';

describe('pickLoopSource', () => {
	it('chooses the WebM where VP9 plays', () => {
		const pick = pickLoopSource(
			LOOP_SOURCES,
			support({ 'video/webm': 'probably', 'video/mp4': 'probably' })
		);
		expect(pick?.path).toBe('/hero/gallery-room.webm');
	});

	it('falls back to the MP4 when VP9 does not', () => {
		const pick = pickLoopSource(LOOP_SOURCES, support({ 'video/mp4': 'probably' }));
		expect(pick?.path).toBe('/hero/gallery-room.mp4');
	});

	it('prefers a confident answer over a hesitant one', () => {
		const pick = pickLoopSource(
			LOOP_SOURCES,
			support({ 'video/webm': 'maybe', 'video/mp4': 'probably' })
		);
		expect(pick?.path).toBe('/hero/gallery-room.mp4');
	});

	it('chooses nothing when neither plays, so only the poster shows', () => {
		expect(pickLoopSource(LOOP_SOURCES, support({}))).toBeUndefined();
	});
});

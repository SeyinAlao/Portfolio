export interface LoopSource {
	path: string;
	type: string;
}

/** Smallest file first; the MP4 is only for browsers that cannot play VP9. */
export const LOOP_SOURCES: readonly LoopSource[] = [
	{ path: '/hero/gallery-room.webm', type: 'video/webm; codecs="vp9"' },
	{ path: '/hero/gallery-room.mp4', type: 'video/mp4; codecs="avc1.640028"' }
];

/**
 * Picks the one file this browser should download. A list of <source> elements lets the browser fall
 * back to the next file after the first fails, which can fetch both; choosing up front caps it at one.
 */
export function pickLoopSource(
	sources: readonly LoopSource[],
	canPlayType: (type: string) => CanPlayTypeResult
): LoopSource | undefined {
	return (
		sources.find((source) => canPlayType(source.type) === 'probably') ??
		sources.find((source) => canPlayType(source.type) === 'maybe')
	);
}

import { describe, expect, it } from 'vitest';
import { renderClick } from './click';

const SAMPLE_RATE = 48_000;

function seeded(seed: number): () => number {
	let state = seed;
	return () => {
		state = (state * 1_664_525 + 1_013_904_223) % 2 ** 32;
		return state / 2 ** 32;
	};
}

function peakOf(samples: Float32Array): number {
	return samples.reduce((peak, sample) => Math.max(peak, Math.abs(sample)), 0);
}

describe('renderClick', () => {
	const click = renderClick(SAMPLE_RATE, seeded(7));

	it('stays short enough to feel instant', () => {
		expect(click.length / SAMPLE_RATE).toBeLessThanOrEqual(0.05);
	});

	it('peaks at full scale without clipping', () => {
		expect(peakOf(click)).toBeCloseTo(1, 5);
	});

	it('hits in the first few milliseconds', () => {
		const attack = click.subarray(0, Math.round(SAMPLE_RATE * 0.003));
		expect(peakOf(attack)).toBe(1);
	});

	it('fades to near silence so it never pops at the end', () => {
		const tail = click.subarray(click.length - Math.round(SAMPLE_RATE * 0.002));
		expect(peakOf(tail)).toBeLessThan(0.02);
	});

	it('renders the same click for the same noise', () => {
		expect(renderClick(SAMPLE_RATE, seeded(7))).toEqual(click);
	});
});

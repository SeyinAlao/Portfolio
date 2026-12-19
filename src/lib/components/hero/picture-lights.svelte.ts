import { SvelteSet } from 'svelte/reactivity';
import hotspots from './hotspots.json';

export type Outline = { left: number; top: number; width: number; height: number };
export type Placement = { box: number[]; homography: number[] };
export type Fixture = { frame: Outline; cord: Outline; art: Placement };

export const fixtures: Record<string, Fixture> = hotspots;

/**
 * Lays a picture onto its frame's paper. Every length is a fraction of the stage width, so the map holds at
 * any size: the homography [a b c; d e f; g h 1] is split into a translation, a linear part and a
 * perspective divide whose depth is the stage width itself.
 */
export function placeArt({ box, homography }: Placement): string {
	const [a, b, c, d, e, f, g, h] = homography;
	const unit = (n: number) => `calc(var(--stage-width) * ${n})`;
	const linear = [a - c * g, d - f * g, b - c * h, e - f * h].join(', ');
	return [
		`width: ${unit(box[0])}`,
		`height: ${unit(box[1])}`,
		`transform: translate(${unit(c)}, ${unit(f)}) matrix(${linear}, 0, 0) perspective(var(--stage-width)) matrix3d(1, 0, ${-g}, 0, 0, 1, ${-h}, 0, 0, 0, 1, 0, 0, 0, 0, 1)`
	].join('; ');
}

const HOVER_LEVEL = 0.4;

class PictureLights {
	enabled = $state(false);
	hovered = $state<string | null>(null);
	readonly #lit = new SvelteSet<string>();

	isLit(slug: string): boolean {
		return this.#lit.has(slug);
	}

	toggle(slug: string): void {
		if (this.#lit.has(slug)) this.#lit.delete(slug);
		else this.#lit.add(slug);
	}

	level(slug: string): number {
		if (this.#lit.has(slug)) return 1;
		return this.hovered === slug ? HOVER_LEVEL : 0;
	}
}

export const pictureLights = new PictureLights();

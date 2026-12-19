import { SvelteSet } from 'svelte/reactivity';
import hotspots from './hotspots.json';

export type Outline = { left: number; top: number; width: number; height: number };
export type Fixture = { frame: Outline; cord: Outline };

export const fixtures: Record<string, Fixture> = hotspots;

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

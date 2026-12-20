import { MediaQuery, SvelteSet } from 'svelte/reactivity';
import { hung } from './fixtures';

const CONTROLS_MEDIA = '(min-width: 64rem) and (hover: hover) and (pointer: fine)';
const HOVER_LEVEL = 0.4;

class PictureLights {
	hovered = $state<string | null>(null);
	readonly #lit: SvelteSet<string>;
	readonly #controls = new MediaQuery(CONTROLS_MEDIA, false);

	/** Lights start on so the room greets a visitor lit; each cord still switches its own light off. */
	constructor(initiallyLit: Iterable<string>) {
		this.#lit = new SvelteSet(initiallyLit);
	}

	get enabled(): boolean {
		return this.#controls.current;
	}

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

export const pictureLights = new PictureLights(hung.map(({ exhibit }) => exhibit.slug));

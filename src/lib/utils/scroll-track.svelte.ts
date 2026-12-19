import type { Attachment } from 'svelte/attachments';
import { prefersReducedMotion } from 'svelte/motion';

const EDGE_TOLERANCE_PX = 4;

export type ScrollDirection = -1 | 1;

/** Tracks a horizontal scroller's edges and pages it one item at a time. */
export class ScrollTrack {
	atStart = $state(true);
	atEnd = $state(false);
	#node: HTMLElement | null = null;

	readonly attach: Attachment<HTMLElement> = (node) => {
		this.#node = node;
		const measure = () => {
			const furthest = node.scrollWidth - node.clientWidth;
			this.atStart = node.scrollLeft <= EDGE_TOLERANCE_PX;
			this.atEnd = node.scrollLeft >= furthest - EDGE_TOLERANCE_PX;
		};

		const resize = new ResizeObserver(measure);
		resize.observe(node);
		node.addEventListener('scroll', measure, { passive: true });

		return () => {
			resize.disconnect();
			node.removeEventListener('scroll', measure);
			this.#node = null;
		};
	};

	step(direction: ScrollDirection): void {
		const node = this.#node;
		if (!node) return;

		const item = node.firstElementChild;
		const gap = Number.parseFloat(getComputedStyle(node).columnGap) || 0;
		const distance = item ? item.getBoundingClientRect().width + gap : node.clientWidth;
		node.scrollBy({
			left: direction * distance,
			behavior: prefersReducedMotion.current ? 'instant' : 'smooth'
		});
	}
}

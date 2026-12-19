import type { Attachment } from 'svelte/attachments';

const REVEALED_CLASS = 'is-revealed';
const VISIBLE_RATIO = 0.2;

export const reveal: Attachment<HTMLElement> = (node) => {
	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			node.classList.add(REVEALED_CLASS);
			observer.disconnect();
		},
		{ threshold: VISIBLE_RATIO }
	);
	observer.observe(node);
	return () => observer.disconnect();
};

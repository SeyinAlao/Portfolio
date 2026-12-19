import type { Attachment } from 'svelte/attachments';

/** Runs `callback` once, when the node comes within `rootMargin` of the viewport. */
export function nearView(callback: () => void, rootMargin = '600px 0px'): Attachment<HTMLElement> {
	return (node) => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				observer.disconnect();
				callback();
			},
			{ rootMargin }
		);
		observer.observe(node);
		return () => observer.disconnect();
	};
}

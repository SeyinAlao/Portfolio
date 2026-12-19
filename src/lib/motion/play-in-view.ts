import type { Attachment } from 'svelte/attachments';
import { prefersReducedMotion } from 'svelte/motion';

export const playInView: Attachment<HTMLVideoElement> = (video) => {
	if (prefersReducedMotion.current) return;

	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) video.play().catch(() => video.pause());
			else video.pause();
		},
		{ threshold: 0.25 }
	);
	observer.observe(video);
	return () => observer.disconnect();
};

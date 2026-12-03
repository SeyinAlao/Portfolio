export function whenMediaMatches(query: string, callback: () => void): () => void {
	const media = window.matchMedia(query);
	if (media.matches) {
		callback();
		return () => {};
	}
	const listener = (event: MediaQueryListEvent) => {
		if (!event.matches) return;
		media.removeEventListener('change', listener);
		callback();
	};
	media.addEventListener('change', listener);
	return () => media.removeEventListener('change', listener);
}

export function whenNearViewport(
	node: Element,
	callback: () => void,
	rootMargin = '100% 0px'
): () => void {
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
}

import { projectAnchorId } from '$lib/data/projects';
import { prefersReducedMotion } from '$lib/utils/browser';

type ScrollResolver = (target: HTMLElement) => number | null;

let resolveScrollTop: ScrollResolver | null = null;

export function registerProjectScrollResolver(resolver: ScrollResolver): () => void {
	resolveScrollTop = resolver;
	return () => {
		if (resolveScrollTop === resolver) resolveScrollTop = null;
	};
}

export function scrollBehavior(): ScrollBehavior {
	return prefersReducedMotion() ? 'auto' : 'smooth';
}

export function scrollToProject(slug: string): void {
	const target = document.getElementById(projectAnchorId(slug));
	if (!target) return;

	const top = resolveScrollTop?.(target) ?? null;
	if (top === null) target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
	else window.scrollTo({ top, behavior: scrollBehavior() });

	target.focus({ preventScroll: true });
}

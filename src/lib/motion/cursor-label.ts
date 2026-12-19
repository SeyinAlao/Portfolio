import type { Attachment } from 'svelte/attachments';
import { MEDIA } from '$lib/utils/media';

const VISIBLE_CLASS = 'is-visible';

export const cursorLabel: Attachment<HTMLElement> = (scope) => {
	if (!window.matchMedia(MEDIA.finePointer).matches) return;

	const label = document.createElement('span');
	label.className = 'cursor-label';
	label.setAttribute('aria-hidden', 'true');
	document.body.append(label);

	const hide = () => label.classList.remove(VISIBLE_CLASS);

	const follow = (event: PointerEvent) => {
		const target = event.target instanceof Element ? event.target.closest('[data-cursor]') : null;
		if (!(target instanceof HTMLElement) || !scope.contains(target)) return hide();

		label.textContent = target.dataset.cursor ?? '';
		label.style.translate = `${event.clientX}px ${event.clientY}px`;
		label.classList.add(VISIBLE_CLASS);
	};

	scope.addEventListener('pointermove', follow);
	scope.addEventListener('pointerleave', hide);
	window.addEventListener('scroll', hide, { passive: true });

	return () => {
		scope.removeEventListener('pointermove', follow);
		scope.removeEventListener('pointerleave', hide);
		window.removeEventListener('scroll', hide);
		label.remove();
	};
};

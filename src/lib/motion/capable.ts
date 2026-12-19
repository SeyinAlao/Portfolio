import type { Attachment } from 'svelte/attachments';
import { isCapableSession } from '$lib/utils/browser';

export function onCapableDevice<T extends Element>(
	load: () => Promise<Attachment<T>>
): Attachment<T> {
	return (node) => {
		if (!isCapableSession()) return;

		let disposed = false;
		let detach: ReturnType<Attachment<T>>;
		load().then((attach) => {
			if (!disposed) detach = attach(node);
		});

		return () => {
			disposed = true;
			if (typeof detach === 'function') detach();
		};
	};
}

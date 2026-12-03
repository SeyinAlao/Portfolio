import type { Handle } from '@sveltejs/kit';
import { introBootScript } from '$lib/intro/intro';

const BOOT_PLACEHOLDER = '%intro.boot%';

export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace(BOOT_PLACEHOLDER, introBootScript)
	});

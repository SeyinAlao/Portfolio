import type { Handle } from '@sveltejs/kit';
import { bootScript } from '$lib/intro/intro';

const BOOT_PLACEHOLDER = '%boot.script%';

export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace(BOOT_PLACEHOLDER, bootScript)
	});

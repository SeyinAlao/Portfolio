import type { Handle } from '@sveltejs/kit';
import { bootScript } from '$lib/boot';

const BOOT_PLACEHOLDER = '%boot.script%';

export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) =>
			html.replace(BOOT_PLACEHOLDER, `<script>${bootScript}</script>`)
	});

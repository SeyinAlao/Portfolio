import type { LayoutLoad } from './$types';

// Static prerendering: better TTFB and CDN delivery for a content-stable
// portfolio site with no per-request dynamic data.
export const prerender = true;

export const load: LayoutLoad = ({ url }) => {
	return {
		url: url.pathname
	};
};

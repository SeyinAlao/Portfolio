import { absoluteUrl } from '$lib/config/site';
import { caseStudies } from '$lib/data/case-studies';
import type { RequestHandler } from './$types';

export const prerender = true;

const PAGES: readonly string[] = ['/', ...caseStudies.map(({ slug }) => `/work/${slug}`)];

export const GET: RequestHandler = () => {
	const urls = PAGES.map((path) => `\t<url><loc>${absoluteUrl(path)}</loc></url>`);
	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls,
		'</urlset>'
	].join('\n');

	return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};

import { SITE_URL, absoluteUrl, site } from '$lib/config/site';
import { profile } from '$lib/data/profile';

export const personSchema = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	name: site.name,
	alternateName: `${profile.name.first} ${profile.name.last}`,
	jobTitle: profile.role,
	description: site.description,
	url: SITE_URL,
	image: absoluteUrl(site.ogImage.path),
	address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
	knowsAbout: ['React', 'TypeScript', 'Next.js', 'SvelteKit', 'Frontend engineering'],
	sameAs: profile.socials.map((social) => social.href)
} as const;

/** Serialises structured data for an inline script, escaping `<` so the payload cannot close the tag. */
export function jsonLdScript(data: object): string {
	const json = JSON.stringify(data).replaceAll('<', '\\u003c');
	return `<script type="application/ld+json">${json}</script>`;
}

import { profile } from '$lib/data/profile';

export const SITE_URL = 'https://seyinalao.dev';

export const site = {
	name: profile.displayName,
	title: `${profile.displayName} | ${profile.role}`,
	description: `${profile.displayName} is a frontend engineer in Lagos building web and mobile products with React, TypeScript and Next.js. Open to frontend internships and contract work.`,
	ogImage: {
		path: '/og.jpg',
		type: 'image/jpeg',
		width: 1200,
		height: 630,
		alt: 'The seyinalao.dev hero: the headline over a lit Lagos gallery room hung with Oja and this site'
	},
	locale: 'en_GB'
} as const;

export function absoluteUrl(path: string): string {
	return new URL(path, SITE_URL).href;
}

export const SOURCE_URL = 'https://github.com/SeyinAlao/Portfolio';

export const HERO_LOOP_ENABLED = true;

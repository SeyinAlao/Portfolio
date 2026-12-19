export const SITE_URL = 'https://seyinalao.dev';

export const site = {
	name: 'Alao Oluwaseyin',
	title: 'Alao Oluwaseyin | Frontend Engineer',
	description:
		'Alao Oluwaseyin is a frontend engineer in Lagos building web and mobile products with React, TypeScript and Next.js. Open to frontend internships and contract work.',
	ogImage: {
		path: '/og.png',
		width: 1200,
		height: 630,
		alt: 'Alao Oluwaseyin, Frontend Engineer'
	},
	locale: 'en_GB'
} as const;

export function absoluteUrl(path: string): string {
	return new URL(path, SITE_URL).href;
}

export const AMBIENT_TRACK_PATH = '/audio/ambient.mp3';

export const SOURCE_URL = 'https://github.com/SeyinAlao/Portfolio';

export const HERO_SCENE_ENABLED = true;

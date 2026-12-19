import type { Picture } from '@sveltejs/enhanced-img';
import { SITE_URL, SOURCE_URL } from '$lib/config/site';
import type { ArchiveEntry, Exhibit, PrivateProject } from '$lib/types/content';
import { caseStudies } from './case-studies';

type ExhibitEntry = Omit<Exhibit, 'still' | 'caseStudy'> & { stillAlt: string };

const STILL_PATH = /\/(?<slug>[^/]+)\.webp$/;

const stillsBySlug = new Map(
	Object.entries(
		import.meta.glob<Picture>('../assets/projects/*.webp', {
			eager: true,
			query: { enhanced: true, w: '480;800;1200' },
			import: 'default'
		})
	).map(([path, picture]) => [STILL_PATH.exec(path)?.groups?.slug, picture])
);

const caseStudySlugs = new Set(caseStudies.map((study) => study.slug));

const exhibitEntries: readonly ExhibitEntry[] = [
	{
		slug: 'scope',
		title: 'Scope',
		year: '2026',
		summary:
			'Job hunting means juggling listings, pay and applications across tabs. Scope pulls live roles from a jobs API, compares market and company pay, and tracks every application on a drag-and-drop board.',
		proof: "Built at FirstBank's innovation lab",
		medium: ['React', 'TanStack Query', 'Zustand', 'TanStack Table'],
		links: { live: 'https://scope-pi.vercel.app/', source: 'https://github.com/SeyinAlao/scope' },
		stillAlt: 'Scope search page with live React job listings'
	},
	{
		slug: 'oja',
		title: 'Oja',
		year: '2026',
		summary:
			'Small sellers on Instagram and WhatsApp spend ages writing listings. Oja turns one to three product photos into a caption, description and price guide in Clear English, Naija Pidgin or Yoruba-flavoured English, on an open-weight Gemma model.',
		proof: 'Made-up product claims: 2 in 60 runs, then 0',
		medium: ['Next.js', 'TypeScript', 'Gemma 4', 'Render'],
		links: { live: 'https://oja-ng.tech/', source: 'https://github.com/SeyinAlao/oja' },
		stillAlt: 'Oja generating a product listing from a short item description'
	},
	{
		slug: 'querycraft',
		title: 'QueryCraft',
		year: '2026',
		summary:
			'Build nested database filters without writing a query. Rules and groups nest to any depth on one recursive tree, which compiles to SQL, MongoDB and GraphQL with a live preview.',
		proof: '98 tests in Vitest',
		medium: ['Next.js', 'TypeScript', 'Zustand', 'DnD Kit'],
		links: {
			live: 'https://query-craft-zeta.vercel.app/',
			source: 'https://github.com/SeyinAlao/QueryCraft'
		},
		stillAlt: 'QueryCraft builder with nested rule groups and the generated query output'
	},
	{
		slug: 'whisperbox',
		title: 'WhisperBox',
		year: '2026',
		summary:
			"A messenger whose server never sees a message. Keys are made in the browser and the private key never leaves it, so the server only ever stores ciphertext. Built for HNG's Stage 4B.",
		proof: 'RSA-OAEP and AES-256-GCM in the browser',
		medium: ['React', 'TypeScript', 'Web Crypto API'],
		links: {
			live: 'https://whisperbox-messaging.vercel.app/',
			source: 'https://github.com/SeyinAlao/Whisperbox-messaging'
		},
		stillAlt: 'WhisperBox conversation view with encrypted messages and delivery ticks'
	}
];

const siteEntry: ExhibitEntry = {
	slug: 'portfolio',
	title: 'seyinalao.dev',
	year: '2026',
	summary:
		'Built with SvelteKit and Svelte 5. The room in the opening film is a scene I modelled and lit in Blender, and its frames link to the work above.',
	proof: 'Hero film rendered in Blender',
	medium: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Blender'],
	links: { live: SITE_URL, source: SOURCE_URL },
	stillAlt: 'The seyinalao.dev hero, with the headline over a film of a gallery room'
};

function toExhibit({ stillAlt, ...entry }: ExhibitEntry): Exhibit {
	const exhibit = { ...entry, caseStudy: caseStudySlugs.has(entry.slug) };
	const picture = stillsBySlug.get(entry.slug);
	return picture ? { ...exhibit, still: { picture, alt: stillAlt } } : exhibit;
}

export const exhibits: readonly Exhibit[] = exhibitEntries.map(toExhibit);

export const thisSite: Exhibit = toExhibit(siteEntry);

export const privateWork: readonly PrivateProject[] = [
	{
		title: 'Complaint tracker',
		year: '2026',
		organisation: 'FirstBank Digital Innovation Lab',
		summary:
			"Built for all of FirstBank's customers to log a complaint and follow it through to resolution. I built the whole frontend: OTP sign-in, complaint logging, status tracking and in-app support. It hasn't launched yet.",
		medium: ['React', 'TypeScript']
	}
];

export const archive: readonly ArchiveEntry[] = [
	{
		title: 'REA Bible AI App',
		year: '2025',
		summary: 'Home and Search screens for an AI Bible app in React Native, tuned for Android.',
		medium: ['React Native', 'TypeScript'],
		status: 'Private'
	},
	{
		title: 'Fridgewise',
		year: '2026',
		summary:
			'Takes stock of your fridge and suggests recipes, with live NGN to USD conversion. Try the demo without signing up.',
		medium: ['React', 'Node.js'],
		status: 'Live',
		url: 'https://fridgewise-ruddy.vercel.app/'
	},
	{
		title: 'Market Intelligence',
		year: '2026',
		summary: 'Tracks stock trends and volatility through the Yahoo Finance API.',
		medium: ['React', 'Chart.js'],
		status: 'Live',
		url: 'https://market-intelligent-dashboard.vercel.app/'
	},
	{
		title: 'AI Finance Advisor',
		year: '2026',
		summary: 'Reads spending patterns and turns them into practical budgeting advice.',
		medium: ['React', 'TypeScript'],
		status: 'Live',
		url: 'https://ai-finance-advisor-dun.vercel.app/'
	}
];

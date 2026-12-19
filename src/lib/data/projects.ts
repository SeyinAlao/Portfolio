import type { Picture } from '@sveltejs/enhanced-img';
import { SITE_URL, SOURCE_URL } from '$lib/config/site';

export interface ProjectLinks {
	live?: string;
	source?: string;
}

export interface Still {
	picture: Picture;
	alt: string;
}

export interface Exhibit {
	slug: string;
	title: string;
	year: string;
	summary: string;
	proof: string;
	medium: readonly string[];
	links: ProjectLinks;
	still?: Still;
	loop?: string;
}

export type ArchiveStatus = 'Live' | 'Private';

export interface ArchiveEntry {
	title: string;
	year: string;
	summary: string;
	medium: readonly string[];
	status: ArchiveStatus;
	url?: string;
}

type ExhibitEntry = Omit<Exhibit, 'still'> & { stillAlt: string };

const stills = import.meta.glob<Picture>('../assets/projects/*.webp', {
	eager: true,
	query: { enhanced: true, w: '480;800;1200' },
	import: 'default'
});

function findStill(slug: string): Picture | undefined {
	return Object.entries(stills).find(([path]) => path.endsWith(`/${slug}.webp`))?.[1];
}

const exhibitEntries: readonly ExhibitEntry[] = [
	{
		slug: 'oja',
		title: 'Oja',
		year: '2026',
		summary:
			"One product photo in, a ready-to-post Instagram or WhatsApp listing out, written by Google's open-weight Gemma model for Nigerian sellers.",
		proof: 'Hacktoberfest AI Challenge entry',
		medium: ['Gemma 4', 'Google AI Studio', 'Render'],
		links: { live: 'https://oja-ng.tech/', source: 'https://github.com/SeyinAlao/oja' },
		stillAlt: 'Oja generating a product listing from a short item description'
	},
	{
		slug: 'querycraft',
		title: 'QueryCraft',
		year: '2026',
		summary:
			'A visual query builder on a recursive query tree. Groups and rules nest to any depth, and one tree compiles to SQL, MongoDB and GraphQL.',
		proof: '98 tests running in CI',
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
			'An end-to-end encrypted messenger. RSA-OAEP and AES-256-GCM run in the browser, and messages travel over WebSockets with delivery ticks.',
		proof: 'Encrypted in the browser',
		medium: ['React', 'TypeScript', 'Web Crypto API'],
		links: {
			live: 'https://whisperbox-messaging.vercel.app/',
			source: 'https://github.com/SeyinAlao/Whisperbox-messaging'
		},
		stillAlt: 'WhisperBox conversation view with encrypted messages and delivery ticks'
	},
	{
		slug: 'scope',
		title: 'Scope',
		year: '2026',
		summary:
			'A job intelligence dashboard with infinite scroll over a live jobs API, a drag-and-drop application tracker and a sortable data grid.',
		proof: "Built at FirstBank's innovation lab",
		medium: ['React', 'TanStack Query', 'Zustand', 'TanStack Table'],
		links: { live: 'https://scope-pi.vercel.app/', source: 'https://github.com/SeyinAlao/scope' },
		stillAlt: 'Scope dashboard showing job listings and the application tracker'
	},
	{
		slug: 'portfolio',
		title: 'seyinalao.dev',
		year: '2026',
		summary:
			'This site, built as a quiet gallery. The hero is a looping film of a Lagos gallery room I modelled and lit in Blender, and its frames link back to the work.',
		proof: 'Hero film rendered in Blender',
		medium: ['SvelteKit', 'Svelte 5', 'TypeScript', 'Blender'],
		links: { live: SITE_URL, source: SOURCE_URL },
		stillAlt: 'The seyinalao.dev hero, with the headline over a film of a gallery room'
	}
];

export const exhibits: readonly Exhibit[] = exhibitEntries.map(({ stillAlt, ...exhibit }) => {
	const picture = findStill(exhibit.slug);
	return picture ? { ...exhibit, still: { picture, alt: stillAlt } } : exhibit;
});

export const archive: readonly ArchiveEntry[] = [
	{
		title: 'REA Bible AI App',
		year: '2025',
		summary: 'Home and Search screens for an AI Bible app in React Native, tuned for Android.',
		medium: ['React Native', 'TypeScript'],
		status: 'Private'
	},
	{
		title: 'Zero Meal Waste Planner',
		year: '2026',
		summary: 'Takes stock of your fridge and suggests recipes, with live NGN to USD conversion.',
		medium: ['React', 'Node.js'],
		status: 'Live',
		url: 'https://fridgewise-ruddy.vercel.app/sign-in'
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

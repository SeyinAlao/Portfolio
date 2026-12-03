import type { Picture } from '@sveltejs/enhanced-img';

export interface ProjectLinks {
	live?: string;
	source?: string;
}

export interface Screenshot {
	picture: Picture;
	src: string;
	alt: string;
}

export interface FeaturedProject {
	slug: string;
	title: string;
	year: string;
	summary: string;
	highlights: readonly string[];
	stack: readonly string[];
	links: ProjectLinks;
	screenshot?: Screenshot;
}

export interface EarlierProject {
	title: string;
	year: string;
	summary: string;
	stack: readonly string[];
	url: string;
}

type FeaturedProjectEntry = Omit<FeaturedProject, 'screenshot'> & { screenshotAlt: string };

const screenshots = import.meta.glob<Picture>('../assets/projects/*.webp', {
	eager: true,
	query: { enhanced: true, w: '320;640;960;1200' },
	import: 'default'
});

function findScreenshot(slug: string): Picture | undefined {
	const match = Object.entries(screenshots).find(([path]) => path.endsWith(`/${slug}.webp`));
	return match?.[1];
}

const featuredEntries: readonly FeaturedProjectEntry[] = [
	{
		slug: 'querycraft',
		title: 'QueryCraft',
		year: '2026',
		summary:
			'A visual query builder built around a recursive query-tree engine, where groups and rules nest to any depth.',
		highlights: [
			'Generators turn the same tree into SQL, MongoDB and GraphQL output.',
			'A 98-test Vitest suite covers the engine, with CI on GitHub Actions.'
		],
		stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'DnD Kit', 'Framer Motion'],
		links: {
			live: 'https://query-craft-zeta.vercel.app/',
			source: 'https://github.com/SeyinAlao/QueryCraft'
		},
		screenshotAlt: 'QueryCraft builder with nested rule groups and the generated query output'
	},
	{
		slug: 'scope',
		title: 'Scope',
		year: '2026',
		summary: "A job intelligence dashboard built at First Bank's Digital Innovation Lab.",
		highlights: [
			'TanStack Query drives cursor-based infinite scroll and dependent queries against a live jobs API, with Zustand persisting saved state.',
			'Includes a drag-and-drop Kanban tracker, a TanStack Table data grid, React Hook Form and Zod forms, and Clerk authentication.'
		],
		stack: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand'],
		links: {
			live: 'https://scope-pi.vercel.app/',
			source: 'https://github.com/SeyinAlao/scope'
		},
		screenshotAlt: 'Scope dashboard showing job listings and the application tracker'
	},
	{
		slug: 'whisperbox',
		title: 'WhisperBox',
		year: '2026',
		summary:
			'An end-to-end encrypted messaging client. RSA-OAEP and AES-256-GCM run in the browser through the Web Crypto API.',
		highlights: [
			'Real-time messaging over WebSockets, with delivery ticks and a Signal-inspired layout.'
		],
		stack: ['React', 'TypeScript', 'Web Crypto API'],
		links: {
			live: 'https://whisperbox-messaging.vercel.app/',
			source: 'https://github.com/SeyinAlao/Whisperbox-messaging'
		},
		screenshotAlt: 'WhisperBox conversation view with encrypted messages and delivery ticks'
	},
	{
		slug: 'oja',
		title: 'Oja',
		year: '2026',
		summary:
			"A product listing writer for Nigerian Instagram and WhatsApp sellers, powered by Google's open-weight Gemma 4 26B model.",
		highlights: [
			'Built for the Hacktoberfest Open-Source AI Challenge (Week 2, Side Hustle theme) and deployed on Render under a custom domain.'
		],
		stack: ['Gemma 4', 'Google AI Studio', 'Render'],
		links: {
			live: 'https://oja-ng.tech/',
			source: 'https://github.com/SeyinAlao/oja'
		},
		screenshotAlt: 'Oja generating a product listing from a short item description'
	},
	{
		slug: 'rea',
		title: 'REA Bible AI App',
		year: '2025',
		summary:
			'The Home and Search screens of an AI-powered Bible app, built in React Native and tuned for smooth performance on Android.',
		highlights: [
			'Worked with the backend developers to connect the APIs and kept the TypeScript components clean and reusable.'
		],
		stack: ['React Native', 'TypeScript'],
		links: {},
		screenshotAlt:
			'REA app home screen with a greeting, the verse of the day and prompts for how you are feeling'
	}
];

export const featuredProjects: readonly FeaturedProject[] = featuredEntries.map(
	({ screenshotAlt, ...project }) => {
		const picture = findScreenshot(project.slug);
		if (!picture) return project;
		return { ...project, screenshot: { picture, src: picture.img.src, alt: screenshotAlt } };
	}
);

export const earlierProjects: readonly EarlierProject[] = [
	{
		title: 'Zero Meal Waste Planner',
		year: '2026',
		summary: 'Takes stock of your fridge and suggests recipes, with live NGN/USD conversion.',
		stack: ['React', 'AI API', 'Node.js'],
		url: 'https://fridgewise-ruddy.vercel.app/sign-in'
	},
	{
		title: 'Market Intelligence',
		year: '2026',
		summary: 'A dashboard tracking stock trends and volatility through the Yahoo Finance API.',
		stack: ['React', 'RapidAPI', 'Chart.js'],
		url: 'https://market-intelligent-dashboard.vercel.app/'
	},
	{
		title: 'AI Finance Advisor',
		year: '2026',
		summary: 'Analyses spending patterns and turns them into practical budgeting advice.',
		stack: ['React', 'TypeScript'],
		url: 'https://ai-finance-advisor-dun.vercel.app/'
	}
];

export function projectAnchorId(slug: string): string {
	return `project-${slug}`;
}

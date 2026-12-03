import { profile } from './profile';

export type RichText = readonly (string | { strong: string })[];

export interface About {
	paragraphs: readonly RichText[];
}

export const about: About = {
	paragraphs: [
		[
			'I’m a software engineering student who bridges the gap between ',
			{ strong: 'rigorous logic' },
			' and ',
			{ strong: 'creative inspiration' },
			'. I spend my time building frontend experiences with React, experimenting with AI-powered interfaces, and creating systems that solve real problems, from attendance monitors to chatbot architectures.'
		],
		[
			'What makes me different is my "creative-engineer" hybrid lens. I’m just as likely to spend hours fixing a 1px UI misalignment as I am to brainstorm product ideas inspired by minimalist art exhibitions, Nigerian street culture, or fashion aesthetics.'
		],
		["At my core, I'm building things that feel ", { strong: 'modern, useful, and memorable.' }]
	]
};

export const terminalCommands: ReadonlyMap<string, string> = new Map([
	['help', 'Available commands: about, skills, socials, clear, whoami'],
	[
		'about',
		`${profile.role} based in Lagos. I care about state, data flow, testing and maintainable architecture.`
	],
	[
		'skills',
		'TypeScript, React, Next.js, SvelteKit, React Native, Tailwind CSS, Zustand, TanStack Query, React Hook Form, Zod, Vitest.'
	],
	['socials', profile.socials.map((social) => `${social.label}: ${social.handle}`).join(' | ')],
	['whoami', 'A software engineering student blending technical precision with creative culture.']
]);

export interface SocialLink {
	label: string;
	handle: string;
	href: string;
}

export interface Profile {
	name: { first: string; last: string };
	role: string;
	location: string;
	availability: string;
	tagline: string;
	status: string;
	email: string;
	resumeUrl: string;
	socials: readonly SocialLink[];
}

export const profile: Profile = {
	name: { first: 'Alao', last: 'Oluwaseyin' },
	role: 'Frontend Engineer',
	location: 'Lagos, Nigeria',
	availability: 'Open to remote work and relocation',
	tagline: 'React, TypeScript and Next.js on the web. React Native on mobile.',
	status: 'Open to frontend engineering roles, remote or on-site.',
	email: 'seyin231@proton.me',
	resumeUrl:
		'https://docs.google.com/document/d/1Wx4pL1BmkBh4T5yv5XG-knpt7VMBtL93Ouml9IPHRB8/edit?usp=sharing',
	socials: [
		{ label: 'GitHub', handle: 'SeyinAlao', href: 'https://github.com/SeyinAlao' },
		{ label: 'LinkedIn', handle: 'seyinalao', href: 'https://www.linkedin.com/in/seyinalao' },
		{ label: 'X', handle: '@seyinalao', href: 'https://x.com/seyinalao' }
	]
};

import type { Asset } from '$app/types';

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
	cv: { file: Asset; label: string };
	socials: readonly SocialLink[];
}

export const profile: Profile = {
	name: { first: 'Alao', last: 'Oluwaseyin' },
	role: 'Frontend Engineer',
	location: 'Lagos, Nigeria',
	availability: 'Open to internships and contract work',
	tagline: 'React, TypeScript and Next.js on the web. React Native on mobile.',
	status: 'Open to frontend internships and contract work, remote or in Lagos.',
	email: 'seyinalao@gmail.com',
	cv: { file: '/seyin-alao-cv.pdf', label: 'Download CV (PDF)' },
	socials: [
		{ label: 'GitHub', handle: 'SeyinAlao', href: 'https://github.com/SeyinAlao' },
		{ label: 'LinkedIn', handle: 'seyinalao', href: 'https://www.linkedin.com/in/seyinalao' }
	]
};

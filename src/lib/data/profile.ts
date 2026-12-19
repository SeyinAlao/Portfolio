import type { Profile } from '$lib/types/content';

export const profile: Profile = {
	name: { first: 'Alao', last: 'Oluwaseyin' },
	displayName: 'Seyin Alao',
	role: 'Frontend Engineer',
	headline: {
		lead: 'Frontend engineer,',
		rest: "building interfaces I'd happily hang in a gallery.",
		marked: 'gallery'
	},
	introduction:
		"I'm in my final year of Software Engineering at Babcock University, and I've spent the past year building frontends at FirstBank's Digital Innovation Lab, Kiasup and HNG, mostly in React, TypeScript and Next.js.",
	workedWith: ['FirstBank Digital Innovation Lab', 'GDG on Campus Babcock', 'HNG', 'Kiasup'],
	location: 'Lagos, Nigeria',
	availability: 'Open to internships and contract work',
	status: 'Open to frontend internships and contract work, remote or in Lagos.',
	email: 'seyinalao@gmail.com',
	cv: { file: '/seyin-alao-cv.pdf', label: 'Download CV (PDF)' },
	socials: [
		{
			network: 'github',
			label: 'GitHub',
			handle: 'SeyinAlao',
			href: 'https://github.com/SeyinAlao'
		},
		{
			network: 'linkedin',
			label: 'LinkedIn',
			handle: 'seyinalao',
			href: 'https://www.linkedin.com/in/seyinalao'
		}
	]
};

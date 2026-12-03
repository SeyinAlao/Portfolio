export interface YearMonth {
	year: number;
	month: number;
}

export interface Role {
	organisation: string;
	title: string;
	start: YearMonth;
	end?: YearMonth;
	location: string;
	highlights: readonly string[];
}

export const experience: readonly Role[] = [
	{
		organisation: 'GDG on Campus, Babcock University',
		title: 'Frontend Specialist',
		start: { year: 2026, month: 9 },
		location: 'Ilishan-Remo',
		highlights: [
			'Plan and teach the Frontend track: session briefs, course material, project specs and workshops on React and modern frontend practice.',
			'Review pull requests and supervise GDG projects.',
			"Build frontend features for GDG AI Grader (React and FastAPI) and the map overlay for GDG Babcock's 3D campus world (React Three Fiber)."
		]
	},
	{
		organisation: 'First Bank of Nigeria, Digital Innovation Lab',
		title: 'Frontend Developer Intern',
		start: { year: 2026, month: 1 },
		end: { year: 2026, month: 7 },
		location: 'Lagos',
		highlights: [
			"Built React and TypeScript interfaces with senior web engineers on FirstHoldco's consumer products, including First Online, using Zustand for client state and React Query for server state.",
			'Built the full frontend of CompliResolve, a mobile-first complaint tracker with OTP sign-in, complaint logging, four-stage status tracking and in-app support chat.',
			'Built complex forms with React Hook Form and full validation logic.'
		]
	},
	{
		organisation: 'HNG Internship (i14)',
		title: 'Frontend Developer Intern',
		start: { year: 2026, month: 4 },
		end: { year: 2026, month: 6 },
		location: 'Remote',
		highlights: [
			'Contributed to Clinsight, an AI healthtech platform that gives patients a plain-language reading of their lab results and routes them to a verified doctor.',
			'Rebuilt the Diagnostic Review screen from scratch in Next.js and Tailwind CSS, with a custom rich-text editor and accordion panels for structured clinical review.',
			"Built QueryCraft and WhisperBox for the programme's challenge stages."
		]
	},
	{
		organisation: 'Kiasup',
		title: 'Frontend Developer',
		start: { year: 2025, month: 9 },
		end: { year: 2026, month: 4 },
		location: 'Remote',
		highlights: [
			'Rebuilt the artisan admin experience in React for a Lagos platform that connects artisans and service providers with clients.',
			'Restructured the codebase into a scalable architecture, including replacing a sidebar with per-dropdown state and handlers with one config-driven component.',
			'Added webcam document capture to artisan onboarding and connected the admin screens to the backend.'
		]
	},
	{
		organisation: 'Babcock University APU',
		title: 'Frontend Developer Intern',
		start: { year: 2025, month: 6 },
		end: { year: 2025, month: 8 },
		location: 'Ilishan-Remo',
		highlights: [
			'Automated a class-monitoring system for 600+ daily classes. Replaced manual tracking with validated reports, significantly improving staff monitoring efficiency.'
		]
	}
];

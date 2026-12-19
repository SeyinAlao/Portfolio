export interface SectionLink {
	id: string;
	label: string;
}

export const sectionLinks: readonly SectionLink[] = [
	{ id: 'projects', label: 'Work' },
	{ id: 'experience', label: 'Experience' },
	{ id: 'writing', label: 'Writing' },
	{ id: 'about', label: 'About' },
	{ id: 'contact', label: 'Contact' }
];

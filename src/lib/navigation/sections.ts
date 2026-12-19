export interface SectionLink {
	id: string;
	label: string;
}

export const sectionLinks: readonly SectionLink[] = [
	{ id: 'projects', label: 'Work' },
	{ id: 'about', label: 'About' },
	{ id: 'experience', label: 'Experience' },
	{ id: 'contact', label: 'Contact' }
];

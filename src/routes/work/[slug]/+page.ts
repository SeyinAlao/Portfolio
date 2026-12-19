import { error } from '@sveltejs/kit';
import { caseStudies, findCaseStudy } from '$lib/data/case-studies';
import { exhibits } from '$lib/data/projects';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => caseStudies.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const study = findCaseStudy(params.slug);
	const exhibit = exhibits.find(({ slug }) => slug === params.slug);
	if (!study || !exhibit) error(404, 'No case study here');
	return { study, exhibit };
};

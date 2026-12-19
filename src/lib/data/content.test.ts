import { describe, expect, it } from 'vitest';
import { hung } from '$lib/components/hero/fixtures';
import hotspots from '$lib/components/hero/hotspots.json';
import { sectionLinks } from '$lib/navigation/sections';
import type { YearMonth } from '$lib/types/content';
import { experience } from './experience';
import { caseStudies } from './case-studies';
import { albums } from './photos';
import { archive, exhibits, privateWork, thisSite } from './projects';
import { studies } from './studies';
import { writing } from './writing';

const duplicates = (values: readonly string[]) =>
	values.filter((value, index) => values.indexOf(value) !== index);

const monthIndex = ({ year, month }: YearMonth) => year * 12 + month;

describe('content', () => {
	it('gives every exhibit, study, archive entry and section a unique key', () => {
		expect(duplicates([...exhibits, thisSite].map((exhibit) => exhibit.slug))).toEqual([]);
		expect(duplicates(studies.map((study) => study.id))).toEqual([]);
		expect(duplicates([...privateWork, ...archive].map((entry) => entry.title))).toEqual([]);
		expect(duplicates(albums.map((album) => album.slug))).toEqual([]);
		expect(duplicates(albums.flatMap((album) => album.photos.map((photo) => photo.slug)))).toEqual(
			[]
		);
		expect(duplicates(sectionLinks.map((link) => link.id))).toEqual([]);
	});

	it('writes every case study about an exhibit and links it from that card', () => {
		const slugs = exhibits.map((exhibit) => exhibit.slug);
		for (const study of caseStudies) expect(slugs, study.slug).toContain(study.slug);
		expect(duplicates(caseStudies.map((study) => study.slug))).toEqual([]);
		expect(exhibits.filter((exhibit) => exhibit.caseStudy).map((exhibit) => exhibit.slug)).toEqual(
			caseStudies.map((study) => study.slug)
		);
	});

	it('links every exhibit somewhere', () => {
		for (const { slug, links } of exhibits) {
			expect(links.live ?? links.source, slug).toBeDefined();
		}
	});

	it('hangs a still in every hero frame that the film leaves blank', () => {
		expect(hung.map(({ exhibit }) => exhibit.slug).sort()).toEqual(Object.keys(hotspots).sort());
		for (const { exhibit } of hung) expect(exhibit.still, exhibit.slug).toBeDefined();
	});

	it('lists roles with the ongoing one first, then by when they ended', () => {
		const ends = experience.map((role) => (role.end ? monthIndex(role.end) : Infinity));
		expect(ends).toEqual(ends.toSorted((a, b) => b - a));
		for (const role of experience) {
			if (role.end) expect(monthIndex(role.end)).toBeGreaterThanOrEqual(monthIndex(role.start));
		}
	});

	it('publishes real dates, newest first, with drafts left out', () => {
		for (const piece of writing) {
			expect(piece.draft).toBeUndefined();
			expect(new Date(piece.published).toISOString().slice(0, 10)).toBe(piece.published);
		}
		const dates = writing.map((piece) => piece.published);
		expect(dates).toEqual(dates.toSorted().reverse());
	});
});

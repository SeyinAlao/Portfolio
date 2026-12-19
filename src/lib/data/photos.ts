import type { Picture } from '@sveltejs/enhanced-img';
import type { Photo } from '$lib/types/content';

type PhotoEntry = Omit<Photo, 'picture'>;

const PRINT_PATH = /\/(?<slug>[^/]+)\.jpg$/;

const printsBySlug = new Map(
	Object.entries(
		import.meta.glob<Picture>('../assets/photos/*.jpg', {
			eager: true,
			query: { enhanced: true, w: '400;720;1080' },
			import: 'default'
		})
	).map(([path, picture]) => [PRINT_PATH.exec(path)?.groups?.slug, picture])
);

const photoEntries: readonly PhotoEntry[] = [
	{
		slug: 'civic-centre',
		title: 'Civic Centre, through the window',
		place: 'Lagos',
		alt: 'The Civic Centre tower and two high-rises under construction, framed by a car window on a bridge'
	},
	{
		slug: 'indigo-tunic',
		title: 'Indigo tunic',
		place: 'Museum',
		alt: 'An indigo cloth tunic covered in cowrie shells and small gourds, hung in a glass case'
	},
	{
		slug: 'lagoon-clouds',
		title: 'Clouds over the lagoon',
		place: 'Lagos',
		alt: 'A wide cloudy sky over the lagoon and a low city skyline, seen from a bridge'
	},
	{
		slug: 'silver-saloon',
		title: 'Silver saloon',
		place: 'Lagos',
		alt: 'A vintage silver saloon car parked along a white wall'
	},
	{
		slug: 'gallery-bench',
		title: 'Bench in the long hall',
		place: 'Museum',
		alt: 'A wooden bench in a bright museum hall, reflected in the polished floor'
	},
	{
		slug: 'lagoon-pylon',
		title: 'Pylon, late afternoon',
		place: 'Lagos',
		alt: 'A power pylon across the lagoon in hazy light, seen past a bridge railing'
	},
	{
		slug: 'stick-figure',
		title: 'Sunny day',
		place: 'Procreate, iPad',
		alt: 'A signed stick-figure drawing with a sun and a flower, open in Procreate on an iPad'
	}
];

export const photos: readonly Photo[] = photoEntries.map((entry) => {
	const picture = printsBySlug.get(entry.slug);
	if (!picture) throw new Error(`No print found for photo "${entry.slug}"`);
	return { ...entry, picture };
});

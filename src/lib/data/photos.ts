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
		alt: 'The Civic Centre tower and two high-rises under construction, framed by a car window on a bridge'
	},
	{
		slug: 'war-cloth',
		alt: 'A Yoruba war cloth of indigo fabric covered in cowrie shells and small gourds, hung in a museum case'
	},
	{
		slug: 'lagoon-clouds',
		alt: 'A wide cloudy sky over the lagoon and a low city skyline, seen from a bridge'
	},
	{
		slug: 'silver-saloon',
		alt: 'A vintage silver saloon car parked along a white wall'
	},
	{
		slug: 'lagoon-pylon',
		alt: 'A power pylon across the lagoon in hazy light, seen past a bridge railing'
	},
	{
		slug: 'portrait',
		alt: 'A personal portrait: a signed stick figure with a sun and a flower, drawn in Procreate on an iPad'
	}
];

export const photos: readonly Photo[] = photoEntries.map((entry) => {
	const picture = printsBySlug.get(entry.slug);
	if (!picture) throw new Error(`No print found for photo "${entry.slug}"`);
	return { ...entry, picture };
});

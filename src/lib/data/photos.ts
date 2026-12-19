import type { Picture } from '@sveltejs/enhanced-img';
import type { Album, Photo } from '$lib/types/content';

type PhotoEntry = Omit<Photo, 'picture'>;
type AlbumEntry = Omit<Album, 'photos'> & { photos: readonly PhotoEntry[] };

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

const albumEntries: readonly AlbumEntry[] = [
	{
		slug: 'photos',
		label: 'Lagos and around',
		icon: 'photos',
		photos: [
			{
				slug: 'civic-centre',
				alt: 'The Civic Centre tower and two high-rises under construction, framed by a car window on a bridge'
			},
			{
				slug: 'music-room',
				alt: 'A dim museum display of old Nigerian film posters, a red electric guitar and talking drums under two projected films of a bicycle wheel'
			},
			{
				slug: 'lagoon-clouds',
				alt: 'A wide cloudy sky over the lagoon and a low city skyline, seen from a bridge'
			},
			{
				slug: 'war-cloth',
				alt: 'A Yoruba war cloth of indigo fabric covered in cowrie shells and small gourds, hung in a museum case'
			},
			{
				slug: 'silver-saloon',
				alt: 'A vintage silver saloon car parked along a white wall'
			},
			{
				slug: 'rooftop-sunset',
				alt: 'An orange and violet sunset over dark rooftops and trees'
			},
			{
				slug: 'lagoon-pylon',
				alt: 'A power pylon across the lagoon in hazy light, seen past a bridge railing'
			}
		]
	},
	{
		slug: 'me',
		label: 'Self-portraits',
		icon: 'person',
		photos: [
			{
				slug: 'at-the-desk',
				alt: 'Seyin at a desk, typing on a laptop beside a monitor full of React code'
			},
			{
				slug: 'lecture-room-door',
				alt: 'Seyin in a striped native outfit, fila and dark glasses, holding up a banknote at a Computer Science lecture room door'
			},
			{
				slug: 'portrait',
				alt: 'A personal portrait: a signed stick figure with a sun and a flower, drawn in Procreate on an iPad'
			}
		]
	}
];

function withPicture(entry: PhotoEntry): Photo {
	const picture = printsBySlug.get(entry.slug);
	if (!picture) throw new Error(`No print found for photo "${entry.slug}"`);
	return { ...entry, picture };
}

export const albums: readonly Album[] = albumEntries.map((album) => ({
	...album,
	photos: album.photos.map(withPicture)
}));

export const GALLERY_TIME_ZONE = 'Africa/Lagos';
export const GALLERY_CITY = 'Lagos';

const OPENING_HOUR = 8;
const CLOSING_HOUR = 22;

export interface GalleryHours {
	open: boolean;
	time: string;
}

const hourFormat = new Intl.DateTimeFormat('en-GB', {
	timeZone: GALLERY_TIME_ZONE,
	hour: 'numeric',
	hourCycle: 'h23'
});

const clockFormat = new Intl.DateTimeFormat('en-US', {
	timeZone: GALLERY_TIME_ZONE,
	hour: 'numeric',
	minute: '2-digit',
	hour12: true
});

function formatClock(date: Date): string {
	return clockFormat
		.formatToParts(date)
		.filter((part) => part.type !== 'literal' || part.value === ':')
		.map((part) => (part.type === 'dayPeriod' ? part.value.toLowerCase() : part.value))
		.join('');
}

export function galleryHours(date: Date): GalleryHours {
	const hour = Number(hourFormat.format(date));
	return { open: hour >= OPENING_HOUR && hour < CLOSING_HOUR, time: formatClock(date) };
}

export function msUntilNextMinute(date: Date): number {
	return 60_000 - (date.getTime() % 60_000);
}

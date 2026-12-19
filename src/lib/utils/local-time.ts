export const HOME_TIME_ZONE = 'Africa/Lagos';
export const HOME_CITY = 'Lagos';

const DAY_START_HOUR = 8;
const DAY_END_HOUR = 22;

export interface LocalTime {
	daytime: boolean;
	time: string;
}

const hourFormat = new Intl.DateTimeFormat('en-GB', {
	timeZone: HOME_TIME_ZONE,
	hour: 'numeric',
	hourCycle: 'h23'
});

const clockFormat = new Intl.DateTimeFormat('en-US', {
	timeZone: HOME_TIME_ZONE,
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

export function localTime(date: Date): LocalTime {
	const hour = Number(hourFormat.format(date));
	return { daytime: hour >= DAY_START_HOUR && hour < DAY_END_HOUR, time: formatClock(date) };
}

export function msUntilNextMinute(date: Date): number {
	return 60_000 - (date.getTime() % 60_000);
}

import type { YearMonth } from '$lib/types/content';

const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' });

function monthName({ year, month }: YearMonth): string {
	return monthFormat.format(Date.UTC(year, month - 1));
}

const pad = (value: number) => String(value).padStart(2, '0');

export function formatMonth(date: YearMonth): string {
	return `${monthName(date)} ${date.year}`;
}

export function isoMonth({ year, month }: YearMonth): string {
	return `${year}-${pad(month)}`;
}

export function formatPeriod(start: YearMonth, end?: YearMonth): string {
	if (!end) return `${monthName(start)} ${start.year} – Present`;
	if (start.year === end.year) return `${monthName(start)} – ${monthName(end)} ${end.year}`;
	return `${monthName(start)} ${start.year} – ${monthName(end)} ${end.year}`;
}

const publishedFormat = new Intl.DateTimeFormat('en-GB', {
	month: 'short',
	year: 'numeric',
	timeZone: 'UTC'
});

export function formatPublished(isoDate: string): string {
	return publishedFormat.format(new Date(`${isoDate}T00:00:00Z`));
}

const signedFormat = new Intl.DateTimeFormat('en-GB', {
	day: 'numeric',
	month: 'short',
	year: 'numeric',
	timeZone: 'Africa/Lagos'
});

export function formatSigned(isoTimestamp: string): string {
	return signedFormat.format(new Date(isoTimestamp));
}

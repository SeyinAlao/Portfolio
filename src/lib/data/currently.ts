import type { YearMonth } from './experience';

export interface CurrentlyEntry {
	label: string;
	value: string;
}

export interface Currently {
	updated: YearMonth;
	entries: readonly CurrentlyEntry[];
}

export const currently: Currently = {
	updated: { year: 2026, month: 12 },
	entries: [
		{
			label: 'Building',
			value: 'A marketplace for local vendors in Ogun State (final-year project)'
		},
		{ label: 'Teaching', value: 'The Frontend track at GDG on Campus Babcock' },
		{ label: 'On rotation', value: 'Fela Kuti, Asake' }
	]
};

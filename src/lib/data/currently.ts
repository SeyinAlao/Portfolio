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
		{ label: 'Building', value: 'AI-powered interfaces and problem-solving systems' },
		{ label: 'Reading', value: 'Essays on interface design' },
		{ label: 'On rotation', value: 'Asake, Mavo' }
	]
};

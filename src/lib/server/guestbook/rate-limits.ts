export interface RateRule {
	name: string;
	limit: number;
	windowSeconds: number;
}

const MINUTE = 60;
const DAY = 24 * 60 * MINUTE;

export const VISITOR_RULES: readonly RateRule[] = [
	{ name: 'visitor-burst', limit: 2, windowSeconds: 10 * MINUTE },
	{ name: 'visitor-day', limit: 6, windowSeconds: DAY }
];

export const BOOK_RULE: RateRule = { name: 'book-day', limit: 150, windowSeconds: DAY };

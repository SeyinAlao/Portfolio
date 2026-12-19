export const CONTACT_LIMITS = {
	nameMax: 100,
	emailMax: 254,
	messageMin: 10,
	messageMax: 5000,
	minFillMs: 3000,
	maxBodyBytes: 20_000,
	challengeTokenMax: 2048
} as const;

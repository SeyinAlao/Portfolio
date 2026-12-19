export interface BotSignals {
	honeypot: string;
	startedAt: number;
}

export function looksAutomated(
	{ honeypot, startedAt }: BotSignals,
	minFillMs: number,
	now = Date.now()
): boolean {
	return honeypot.length > 0 || now - startedAt < minFillMs;
}

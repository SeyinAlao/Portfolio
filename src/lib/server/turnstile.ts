import * as v from 'valibot';

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const VERIFY_TIMEOUT_MS = 5000;

const siteverifySchema = v.object({ success: v.boolean() });

export interface ChallengeCheck {
	token: string;
	secret: string;
	remoteIp: string;
}

/**
 * Asks Cloudflare whether a Turnstile token was earned by a person on this site and has not been
 * spent or expired. Tokens are single use, so a replayed one fails here.
 */
export async function verifyChallenge(
	{ token, secret, remoteIp }: ChallengeCheck,
	fetcher: typeof fetch = fetch
): Promise<boolean> {
	const response = await fetcher(SITEVERIFY_URL, {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({ secret, response: token, remoteip: remoteIp }),
		signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS)
	});
	if (!response.ok) return false;

	const result = v.safeParse(siteverifySchema, await response.json());
	return result.success && result.output.success;
}

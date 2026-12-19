import { GUESTBOOK_LIMITS } from '$lib/guestbook/limits';
import type { SignatureFields } from '$lib/guestbook/schema';
import type { GuestbookEntry } from '$lib/guestbook/types';
import { BOOK_RULE, VISITOR_RULES, type RateRule } from './rate-limits';
import { signMessage, verifyMessage } from './signing';
import type { GuestbookStore } from './store';

export const HIDE_PATH = '/guestbook/hide';

export type SignOutcome =
	| { ok: true; entry: GuestbookEntry }
	| { ok: false; reason: 'rate_limited' };

interface GuestbookOptions {
	store: GuestbookStore;
	now?: () => number;
	newId?: () => string;
}

const hideMessage = (id: string) => `hide:${id}`;

export function createGuestbook({
	store,
	now = Date.now,
	newId = () => crypto.randomUUID()
}: GuestbookOptions) {
	let signingKey: Promise<string> | undefined;

	function key(): Promise<string> {
		signingKey ??= store.signingKey().catch((error: unknown) => {
			signingKey = undefined;
			throw error;
		});
		return signingKey;
	}

	async function withinLimits(rules: readonly RateRule[], subject?: string): Promise<boolean> {
		const counts = await Promise.all(
			rules.map((rule) =>
				store.hit(subject ? `${rule.name}:${subject}` : rule.name, rule.windowSeconds)
			)
		);
		return counts.every((count, index) => count <= rules[index].limit);
	}

	return {
		latest(): Promise<GuestbookEntry[]> {
			return store.latest(GUESTBOOK_LIMITS.shownEntries);
		},

		find(id: string): Promise<GuestbookEntry | null> {
			return store.find(id);
		},

		async sign(fields: SignatureFields, visitorAddress: string): Promise<SignOutcome> {
			const visitor = (await signMessage(await key(), `visitor:${visitorAddress}`)).slice(0, 22);
			if (!(await withinLimits(VISITOR_RULES, visitor)))
				return { ok: false, reason: 'rate_limited' };
			if (!(await withinLimits([BOOK_RULE]))) return { ok: false, reason: 'rate_limited' };

			const entry: GuestbookEntry = {
				id: newId(),
				...fields,
				signedAt: new Date(now()).toISOString()
			};
			await store.add(entry);
			return { ok: true, entry };
		},

		async hideLink(origin: string, id: string): Promise<string> {
			const url = new URL(HIDE_PATH, origin);
			url.searchParams.set('note', id);
			url.searchParams.set('sig', await signMessage(await key(), hideMessage(id)));
			return url.href;
		},

		async canHide(id: string, signature: string): Promise<boolean> {
			return id.length > 0 && verifyMessage(await key(), hideMessage(id), signature);
		},

		hide(id: string): Promise<boolean> {
			return store.hide(id);
		}
	};
}

export type Guestbook = ReturnType<typeof createGuestbook>;

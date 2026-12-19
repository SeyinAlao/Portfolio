import type { GuestbookEntry } from '$lib/guestbook/types';
import { createSecret } from './signing';
import type { GuestbookStore } from './store';

interface Window {
	count: number;
	closesAt: number;
}

export function createMemoryStore(now: () => number = Date.now): GuestbookStore {
	const entries = new Map<string, GuestbookEntry>();
	const wall = new Set<string>();
	const windows = new Map<string, Window>();
	const secret = createSecret();

	return {
		async latest(count) {
			return [...wall]
				.map((id) => entries.get(id)!)
				.sort((a, b) => b.signedAt.localeCompare(a.signedAt))
				.slice(0, count);
		},

		async find(id) {
			return entries.get(id) ?? null;
		},

		async add(entry) {
			entries.set(entry.id, entry);
			wall.add(entry.id);
		},

		async hide(id) {
			return wall.delete(id);
		},

		async hit(bucket, windowSeconds) {
			const current = windows.get(bucket);
			const window =
				current && current.closesAt > now()
					? current
					: { count: 0, closesAt: now() + windowSeconds * 1000 };
			window.count += 1;
			windows.set(bucket, window);
			return window.count;
		},

		async signingKey() {
			return secret;
		}
	};
}

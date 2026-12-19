import type { GuestbookEntry } from '$lib/guestbook/types';

export interface GuestbookStore {
	latest(count: number): Promise<GuestbookEntry[]>;
	find(id: string): Promise<GuestbookEntry | null>;
	add(entry: GuestbookEntry): Promise<void>;
	hide(id: string): Promise<boolean>;
	/** Counts a hit in a fixed window that opens on the first hit, and returns the count so far. */
	hit(bucket: string, windowSeconds: number): Promise<number>;
	/** The book's HMAC key, created once and then shared by every instance. */
	signingKey(): Promise<string>;
}

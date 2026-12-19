import type { Redis } from '@upstash/redis';
import { parseEntry } from '$lib/guestbook/schema';
import type { GuestbookEntry } from '$lib/guestbook/types';
import { createSecret } from './signing';
import type { GuestbookStore } from './store';

const KEYS = {
	wall: 'guestbook:wall',
	entry: (id: string) => `guestbook:entry:${id}`,
	hits: (bucket: string) => `guestbook:hits:${bucket}`,
	signingKey: 'guestbook:signing-key'
};

function decodeEntry(raw: unknown): GuestbookEntry | null {
	if (typeof raw !== 'string') return null;
	try {
		return parseEntry(JSON.parse(raw));
	} catch {
		return null;
	}
}

/** Expects a client created with `automaticDeserialization: false`, so values round-trip as written. */
export function createRedisStore(redis: Redis): GuestbookStore {
	return {
		async latest(count) {
			const ids = await redis.zrange<string[]>(KEYS.wall, 0, count - 1, { rev: true });
			if (ids.length === 0) return [];
			const rows = await redis.mget<unknown[]>(...ids.map(KEYS.entry));
			return rows.map(decodeEntry).filter((entry) => entry !== null);
		},

		async find(id) {
			return decodeEntry(await redis.get(KEYS.entry(id)));
		},

		async add(entry) {
			await redis
				.multi()
				.set(KEYS.entry(entry.id), JSON.stringify(entry))
				.zadd(KEYS.wall, { score: Date.parse(entry.signedAt), member: entry.id })
				.exec();
		},

		async hide(id) {
			return (await redis.zrem(KEYS.wall, id)) > 0;
		},

		async hit(bucket, windowSeconds) {
			const key = KEYS.hits(bucket);
			const [, count] = await redis
				.pipeline()
				.set(key, 0, { nx: true, ex: windowSeconds })
				.incr(key)
				.exec<[unknown, number]>();
			return count;
		},

		async signingKey() {
			await redis.set(KEYS.signingKey, createSecret(), { nx: true });
			const key = await redis.get<string>(KEYS.signingKey);
			if (!key) throw new Error('Guestbook signing key is missing');
			return key;
		}
	};
}

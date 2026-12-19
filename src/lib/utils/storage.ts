function attempt<T>(operation: () => T): T | undefined {
	try {
		return operation();
	} catch {
		return undefined;
	}
}

export function readStorage(key: string): string | null {
	return attempt(() => localStorage.getItem(key)) ?? null;
}

export function writeStorage(key: string, value: string): void {
	attempt(() => localStorage.setItem(key, value));
}

export function removeStorage(key: string): void {
	attempt(() => localStorage.removeItem(key));
}

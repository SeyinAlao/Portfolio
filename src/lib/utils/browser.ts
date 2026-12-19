import { MEDIA } from '$lib/motion/tokens';

export const MOTION_CLASS = 'motion';

export function prefersReducedMotion(): boolean {
	return window.matchMedia(MEDIA.reducedMotion).matches;
}

export function readStorage(storage: () => Storage, key: string): string | null {
	try {
		return storage().getItem(key);
	} catch {
		return null;
	}
}

export function writeStorage(storage: () => Storage, key: string, value: string): boolean {
	try {
		storage().setItem(key, value);
		return true;
	} catch {
		return false;
	}
}

export function removeStorage(storage: () => Storage, key: string): boolean {
	try {
		storage().removeItem(key);
		return true;
	} catch {
		return false;
	}
}

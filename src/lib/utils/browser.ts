import { MEDIA } from '$lib/motion/tokens';

const MIN_DEVICE_MEMORY_GB = 4;

interface NavigatorHints {
	deviceMemory?: number;
	connection?: { saveData?: boolean };
}

export function prefersReducedMotion(): boolean {
	return window.matchMedia(MEDIA.reducedMotion).matches;
}

export function supportsPerformantWebGL(): boolean {
	const canvas = document.createElement('canvas');
	const context = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true });
	if (!context) return false;
	context.getExtension('WEBGL_lose_context')?.loseContext();
	return true;
}

export function canRenderHeroScene(): boolean {
	if (prefersReducedMotion() || !window.matchMedia(MEDIA.heroScene).matches) return false;

	const { deviceMemory, connection } = navigator as Navigator & NavigatorHints;
	if (typeof deviceMemory === 'number' && deviceMemory < MIN_DEVICE_MEMORY_GB) return false;
	if (connection?.saveData === true) return false;

	return supportsPerformantWebGL();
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

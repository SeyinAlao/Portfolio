import { MEDIA } from '$lib/motion/tokens';

interface NavigatorHints {
	deviceMemory?: number;
	connection?: { saveData?: boolean };
}

export interface CapabilityRule {
	media: string;
	reducedMotion: string;
	minDeviceMemoryGb: number;
}

export const CAPABLE_CLASS = 'capable';
export const MOTION_CLASS = 'motion';

export const CAPABLE_DEVICE: CapabilityRule = {
	media: MEDIA.capable,
	reducedMotion: MEDIA.reducedMotion,
	minDeviceMemoryGb: 4
};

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

export function isCapableDevice(rule: CapabilityRule): boolean {
	if (window.matchMedia(rule.reducedMotion).matches) return false;
	if (!window.matchMedia(rule.media).matches) return false;
	const { deviceMemory, connection } = navigator as Navigator & NavigatorHints;
	if (typeof deviceMemory === 'number' && deviceMemory < rule.minDeviceMemoryGb) return false;
	return connection?.saveData !== true;
}

export function capabilityProbeSource(): string {
	const rule = JSON.stringify(CAPABLE_DEVICE);
	return `(${isCapableDevice.toString()})(${rule}) && (${supportsPerformantWebGL.toString()})()`;
}

export function isCapableSession(): boolean {
	return document.documentElement.classList.contains(CAPABLE_CLASS);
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

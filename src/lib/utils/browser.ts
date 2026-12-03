const INTERACTION_EVENTS = [
	'pointermove',
	'pointerdown',
	'keydown',
	'wheel',
	'touchstart',
	'scroll'
];

export function supportsPerformantWebGL(): boolean {
	const canvas = document.createElement('canvas');
	const context = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true });
	if (!context) return false;
	context.getExtension('WEBGL_lose_context')?.loseContext();
	return true;
}

export function onFirstInteraction(callback: () => void): () => void {
	const handle = () => {
		removeListeners();
		callback();
	};
	const removeListeners = () => {
		for (const type of INTERACTION_EVENTS) window.removeEventListener(type, handle);
	};

	for (const type of INTERACTION_EVENTS) {
		window.addEventListener(type, handle, { passive: true });
	}
	return removeListeners;
}

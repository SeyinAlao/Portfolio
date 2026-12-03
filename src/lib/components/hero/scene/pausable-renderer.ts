import { WebGLRenderer } from 'three';

type AnimationLoop = Parameters<WebGLRenderer['setAnimationLoop']>[0];

export interface PausableRenderer {
	renderer: WebGLRenderer;
	setPaused(paused: boolean): void;
}

export function createPausableRenderer(canvas: HTMLCanvasElement): PausableRenderer {
	const renderer = new WebGLRenderer({
		canvas,
		alpha: true,
		antialias: true,
		powerPreference: 'low-power'
	});
	const setAnimationLoop = renderer.setAnimationLoop.bind(renderer);
	let loop: AnimationLoop = null;
	let paused = false;

	renderer.setAnimationLoop = (callback) => {
		loop = callback;
		if (!paused) setAnimationLoop(callback);
	};

	return {
		renderer,
		setPaused(next) {
			if (next === paused) return;
			paused = next;
			setAnimationLoop(paused ? null : loop);
		}
	};
}

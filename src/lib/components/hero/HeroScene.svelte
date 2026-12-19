<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { HERO_SCENE_ENABLED } from '$lib/config/site';
	import type { GalleryScene } from '$lib/hero/gallery-scene';
	import { readPalette } from '$lib/hero/palette';
	import { theme } from '$lib/theme/theme.svelte';

	interface NavigatorHints {
		deviceMemory?: number;
		connection?: { saveData?: boolean };
	}

	const SCENE_MEDIA =
		'(min-width: 80rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
	const MIN_DEVICE_MEMORY_GB = 4;
	const IDLE_TIMEOUT_MS = 1200;

	let shown = $state(false);
	let scene: GalleryScene | null = null;

	function deviceCanRunScene(): boolean {
		if (!window.matchMedia(SCENE_MEDIA).matches) return false;
		const { deviceMemory, connection } = navigator as Navigator & NavigatorHints;
		if (connection?.saveData) return false;
		return deviceMemory === undefined || deviceMemory >= MIN_DEVICE_MEMORY_GB;
	}

	function whenIdle(): Promise<void> {
		return new Promise((resolve) => {
			if ('requestIdleCallback' in window)
				requestIdleCallback(() => resolve(), { timeout: IDLE_TIMEOUT_MS });
			else setTimeout(resolve, IDLE_TIMEOUT_MS);
		});
	}

	const mountScene: Attachment<HTMLCanvasElement> = (canvas) => {
		if (!deviceCanRunScene()) return;
		let disposed = false;

		whenIdle()
			.then(() => import('$lib/hero/gallery-scene'))
			.then(({ createGalleryScene }) => {
				if (disposed) return;
				scene = createGalleryScene(canvas, readPalette(), () => (shown = true));
			});

		return () => {
			disposed = true;
			scene?.dispose();
			scene = null;
		};
	};

	$effect(() => {
		if (theme.current) scene?.setPalette(readPalette());
	});
</script>

{#if HERO_SCENE_ENABLED}
	<canvas class="hero-scene" class:shown aria-hidden="true" {@attach mountScene}></canvas>
{/if}

<style>
	.hero-scene {
		display: none;
	}

	@media (min-width: 80rem) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
		.hero-scene {
			position: absolute;
			top: 0;
			left: 46rem;
			display: block;
			width: calc(100% - 46rem);
			height: min(100svh, 52rem);
			pointer-events: none;
			opacity: 0;
			transition: opacity 900ms var(--ease-out);
		}

		.hero-scene.shown {
			opacity: 1;
		}
	}
</style>

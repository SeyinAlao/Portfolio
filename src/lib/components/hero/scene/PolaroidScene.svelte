<script lang="ts">
	import { Canvas } from '@threlte/core';
	import { NoToneMapping } from 'three';
	import type { FeaturedProject } from '$lib/data/projects';
	import { createPausableRenderer, type PausableRenderer } from './pausable-renderer';
	import StackContent from './StackContent.svelte';

	interface Props {
		projects: readonly FeaturedProject[];
		active: boolean;
		developed: boolean;
		developing: boolean;
		onselect: (slug: string) => void;
		onready: () => void;
	}

	let { projects, active, developed, developing, onselect, onready }: Props = $props();

	let pausable = $state.raw<PausableRenderer>();
	let hovering = $state(false);

	function createRenderer(canvas: HTMLCanvasElement) {
		pausable = createPausableRenderer(canvas);
		return pausable.renderer;
	}

	$effect(() => {
		pausable?.setPaused(!active);
	});
</script>

<div class="h-full w-full" style:cursor={hovering ? 'pointer' : undefined}>
	<Canvas {createRenderer} dpr={[1, 2]} renderMode="on-demand" toneMapping={NoToneMapping}>
		<StackContent
			{projects}
			{developed}
			{developing}
			{onselect}
			{onready}
			onhoverchange={(value) => (hovering = value)}
		/>
	</Canvas>
</div>

<script lang="ts">
	import { onMount, type Component, type ComponentProps } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { projectAnchorId, type FeaturedProject } from '$lib/data/projects';
	import { onFirstInteraction, supportsPerformantWebGL } from '$lib/utils/browser';
	import type PolaroidScene from './scene/PolaroidScene.svelte';
	import StackFallback from './StackFallback.svelte';

	interface Props {
		projects: readonly FeaturedProject[];
		class?: string;
	}

	let { projects, class: className = '' }: Props = $props();

	let container: HTMLDivElement;
	let Scene = $state.raw<Component<ComponentProps<typeof PolaroidScene>>>();
	let inView = $state(false);
	let sceneReady = $state(false);

	const sceneEnabled = $derived(Scene !== undefined && !prefersReducedMotion.current);

	onMount(() => {
		let interacted = false;
		let loadRequested = false;

		const loadSceneIfWanted = () => {
			if (!interacted || !inView || loadRequested || prefersReducedMotion.current) return;
			loadRequested = true;
			if (!supportsPerformantWebGL()) return;
			import('./scene/PolaroidScene.svelte').then((module) => (Scene = module.default));
		};

		const observer = new IntersectionObserver(([entry]) => {
			inView = entry.isIntersecting;
			loadSceneIfWanted();
		});
		observer.observe(container);

		const stopListening = onFirstInteraction(() => {
			interacted = true;
			loadSceneIfWanted();
		});

		return () => {
			observer.disconnect();
			stopListening();
		};
	});

	function selectProject(slug: string) {
		const target = document.getElementById(projectAnchorId(slug));
		if (!target) return;
		target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		target.focus({ preventScroll: true });
	}
</script>

<div bind:this={container} class="stack {className}" aria-hidden="true">
	<div class="layer" class:faded={sceneEnabled && sceneReady}>
		<StackFallback {projects} />
	</div>

	{#if sceneEnabled && Scene}
		<div class="layer faded" class:shown={sceneReady}>
			<Scene
				{projects}
				active={inView}
				onselect={selectProject}
				onready={() => (sceneReady = true)}
			/>
		</div>
	{/if}
</div>

<style>
	.stack {
		position: relative;
		container-type: size;
	}

	.layer {
		position: absolute;
		inset: 0;
		transition: opacity 0.5s ease;
	}

	.faded {
		opacity: 0;
		pointer-events: none;
	}

	.shown {
		opacity: 1;
		pointer-events: auto;
	}
</style>

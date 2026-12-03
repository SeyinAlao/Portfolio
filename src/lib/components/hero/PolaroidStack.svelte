<script lang="ts">
	import { onMount, type Component, type ComponentProps } from 'svelte';
	import type { FeaturedProject } from '$lib/data/projects';
	import { whenIntroRevealed } from '$lib/intro/intro';
	import { scrollToProject } from '$lib/motion/project-navigation';
	import { DEVELOP, seconds } from '$lib/motion/tokens';
	import { sound } from '$lib/sound/sound.svelte';
	import { canRenderHeroScene } from '$lib/utils/browser';
	import type PolaroidScene from './scene/PolaroidScene.svelte';
	import StackFallback from './StackFallback.svelte';

	interface Props {
		projects: readonly FeaturedProject[];
		class?: string;
		style?: string;
	}

	let { projects, class: className = '', style = '' }: Props = $props();

	let container: HTMLDivElement;
	let Scene = $state.raw<Component<ComponentProps<typeof PolaroidScene>>>();
	let inView = $state(false);
	let revealed = $state(false);
	let sceneReady = $state(false);
	let fallbackDevelops = $state(false);

	onMount(() => {
		let disposed = false;
		let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

		whenIntroRevealed().then(() => {
			if (disposed) return;
			revealed = true;
			fallbackTimer = setTimeout(() => {
				if (!sceneReady) fallbackDevelops = true;
			}, DEVELOP.sceneTimeout * 1000);
		});

		const dispose = () => {
			disposed = true;
			clearTimeout(fallbackTimer);
		};

		if (!canRenderHeroScene()) {
			fallbackDevelops = true;
			return dispose;
		}

		let loadRequested = false;
		const observer = new IntersectionObserver(([entry]) => {
			inView = entry.isIntersecting;
			if (!inView || loadRequested) return;
			loadRequested = true;
			import('./scene/PolaroidScene.svelte')
				.then((module) => (Scene = module.default))
				.catch(() => (fallbackDevelops = true));
		});
		observer.observe(container);

		return () => {
			dispose();
			observer.disconnect();
		};
	});

	function selectProject(slug: string) {
		sound.shutter();
		scrollToProject(slug);
	}
</script>

<div
	bind:this={container}
	class="stack {className}"
	style="--crossfade: {seconds(DEVELOP.crossfade)}; {style}"
	aria-hidden="true"
>
	<div class="layer" class:faded={sceneReady}>
		<StackFallback {projects} developed={revealed && fallbackDevelops} onselect={selectProject} />
	</div>

	{#if Scene}
		<div class="layer faded" class:shown={sceneReady}>
			<Scene
				{projects}
				active={inView}
				developed={fallbackDevelops}
				developing={revealed && sceneReady}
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
		transition: opacity var(--crossfade) var(--ease-out);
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

<script lang="ts">
	import type { FeaturedProject } from '$lib/data/projects';
	import Polaroid from '$lib/components/ui/Polaroid.svelte';
	import { CARD, CARD_HEIGHT, STACK_BOUNDS, restingPose } from './stack-layout';

	let { projects }: { projects: readonly FeaturedProject[] } = $props();

	const cards = $derived(
		projects
			.map((project, index) => ({ project, pose: restingPose(index, projects.length) }))
			.toReversed()
	);

	function placement(x: number, y: number, rotation: number): string {
		const left = x - CARD.width / 2;
		const top = STACK_BOUNDS.centerY - y - CARD_HEIGHT / 2;
		return [
			`left: calc(50% + ${left} * var(--unit))`,
			`top: calc(50% + ${top} * var(--unit))`,
			`rotate: ${(-rotation * 180) / Math.PI}deg`
		].join('; ');
	}
</script>

<div
	class="stack"
	style="--unit: min(100cqw / {STACK_BOUNDS.width}, 100cqh / {STACK_BOUNDS.height})"
>
	{#each cards as { project, pose } (project.slug)}
		<Polaroid
			title={project.title}
			screenshot={project.screenshot}
			decorative
			loading="eager"
			class="card"
			style={placement(pose.x, pose.y, pose.rotation)}
		/>
	{/each}
</div>

<style>
	.stack {
		position: absolute;
		inset: 0;
	}

	.stack :global(.card) {
		position: absolute;
		width: var(--unit);
	}
</style>

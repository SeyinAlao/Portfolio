<script lang="ts">
	import { projectAnchorId, type FeaturedProject } from '$lib/data/projects';
	import { DEVELOP, seconds } from '$lib/motion/tokens';
	import Polaroid from '$lib/components/ui/Polaroid.svelte';
	import { FILM_COLORS } from './film-colors';
	import { CARD, CARD_HEIGHT, STACK_BOUNDS, restingPose } from './stack-layout';

	interface Props {
		projects: readonly FeaturedProject[];
		developed: boolean;
		onselect: (slug: string) => void;
	}

	let { projects, developed, onselect }: Props = $props();

	const cards = $derived(
		projects
			.map((project, index) => ({ project, index, pose: restingPose(index, projects.length) }))
			.toReversed()
	);

	const style = [
		`--unit: min(100cqw / ${STACK_BOUNDS.width}, 100cqh / ${STACK_BOUNDS.height})`,
		`--develop-duration: ${seconds(DEVELOP.duration)}`,
		`--develop-stagger: ${seconds(DEVELOP.stagger)}`,
		`--film-base: ${FILM_COLORS.base}`,
		`--film-shadow: ${FILM_COLORS.shadow}`
	].join('; ');

	function placement(x: number, y: number, rotation: number): string {
		const left = x - CARD.width / 2;
		const top = STACK_BOUNDS.centerY - y - CARD_HEIGHT / 2;
		return [
			`left: calc(50% + ${left} * var(--unit))`,
			`top: calc(50% + ${top} * var(--unit))`,
			`rotate: ${(-rotation * 180) / Math.PI}deg`
		].join('; ');
	}

	function select(event: MouseEvent, slug: string) {
		event.preventDefault();
		onselect(slug);
	}
</script>

<svelte:head>
	<noscript>
		<style>
			.stack-film {
				display: none;
			}
		</style>
	</noscript>
</svelte:head>

<div class="stack" class:developed {style}>
	{#each cards as { project, index, pose } (project.slug)}
		<a
			href="#{projectAnchorId(project.slug)}"
			tabindex="-1"
			class="card"
			style={placement(pose.x, pose.y, pose.rotation)}
			onclick={(event) => select(event, project.slug)}
		>
			<Polaroid title={project.title} screenshot={project.screenshot} decorative loading="eager">
				<span class="stack-film film" style="--i: {index}"></span>
				<span class="stack-film latent" style="--i: {index}"></span>
			</Polaroid>
		</a>
	{/each}
</div>

<style>
	.stack {
		position: absolute;
		inset: 0;
	}

	.card {
		position: absolute;
		display: block;
		width: var(--unit);
		transition: translate var(--duration-fast) var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.card:hover {
			translate: 0 -2%;
		}
	}

	.stack-film {
		position: absolute;
		inset: 0;
		transition-property: opacity;
		transition-timing-function: var(--ease-soft);
	}

	.film {
		background-color: var(--film-base);
		transition-duration: calc(var(--develop-duration) * 0.6);
		transition-delay: calc(var(--i) * var(--develop-stagger));
	}

	.latent {
		background-color: var(--film-shadow);
		opacity: 0.35;
		transition-duration: var(--develop-duration);
		transition-delay: calc(var(--i) * var(--develop-stagger) + var(--develop-duration) * 0.3);
	}

	.developed .film,
	.developed .latent {
		opacity: 0;
	}

	@media (prefers-reduced-motion: reduce), (width < 48rem) {
		.stack-film {
			display: none;
		}
	}
</style>

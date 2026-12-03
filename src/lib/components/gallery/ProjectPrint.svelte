<script lang="ts">
	import { projectAnchorId, type FeaturedProject } from '$lib/data/projects';
	import { sound } from '$lib/sound/sound.svelte';
	import { catalogueNumber } from '$lib/utils/format';
	import Placard from './Placard.svelte';

	let { project, index }: { project: FeaturedProject; index: number } = $props();

	const anchorId = $derived(projectAnchorId(project.slug));
	const primaryLink = $derived(project.links.live ?? project.links.source);
</script>

{#snippet photo()}
	{#if project.screenshot}
		<enhanced:img
			src={project.screenshot.picture}
			alt={project.screenshot.alt}
			sizes="(min-width: 64rem) 44vw, 90vw"
			loading="lazy"
			decoding="async"
		/>
	{:else}
		<span class="placeholder">{project.title}</span>
	{/if}
{/snippet}

<article id={anchorId} tabindex="-1" aria-labelledby="{anchorId}-title" class="print">
	<div class="spotlight" aria-hidden="true"></div>

	<figure class="frame" data-parallax>
		{#if primaryLink}
			<a
				href={primaryLink}
				target="_blank"
				rel="external noopener noreferrer"
				tabindex="-1"
				class="mat"
				onclick={() => sound.shutter()}
			>
				{@render photo()}
			</a>
		{:else}
			<div class="mat">{@render photo()}</div>
		{/if}
	</figure>

	<Placard
		titleId="{anchorId}-title"
		catalogue={catalogueNumber(index)}
		title={project.title}
		year={project.year}
		medium={project.stack}
		description={project.summary}
		notes={project.highlights}
		links={project.links}
	/>
</article>

<style>
	.print {
		position: relative;
		display: grid;
		gap: 2rem;
		outline-offset: 1rem;
	}

	.spotlight {
		display: none;
	}

	.frame {
		position: relative;
		margin: 0;
		width: var(--frame-w, 100%);
		padding: clamp(0.5rem, 1vw, 0.85rem);
		background-color: var(--frame);
		box-shadow:
			0 1px 2px rgb(20 14 8 / 0.25),
			0 24px 40px -24px rgb(40 26 12 / 0.55);
	}

	.mat {
		display: block;
		padding: 7%;
		background-color: var(--paper);
		box-shadow: inset 0 0 0 1px rgb(26 20 14 / 0.08);
	}

	.mat :global(picture) {
		display: contents;
	}

	.mat :global(img),
	.placeholder {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		object-position: top;
		box-shadow: 0 0 0 1px rgb(26 20 14 / 0.12);
	}

	.placeholder {
		display: grid;
		place-items: center;
		background-color: #e9e3d7;
		font-family: var(--font-space);
		font-weight: 700;
		text-transform: uppercase;
		color: rgb(26 26 26 / 0.7);
	}

	@media (min-width: 64rem) {
		.print {
			grid-template-columns: var(--frame-w) var(--placard-w);
			align-items: end;
			gap: var(--print-gap);
		}

		.frame::before {
			content: '';
			position: absolute;
			bottom: 100%;
			left: 25%;
			width: 50%;
			height: 2.5rem;
			background:
				linear-gradient(
						to top right,
						transparent calc(50% - 0.5px),
						var(--wire) 50%,
						transparent calc(50% + 0.5px)
					)
					left / 50% 100% no-repeat,
				linear-gradient(
						to top left,
						transparent calc(50% - 0.5px),
						var(--wire) 50%,
						transparent calc(50% + 0.5px)
					)
					right / 50% 100% no-repeat;
		}

		.spotlight {
			display: block;
			position: absolute;
			inset: -45% -20% -20%;
			z-index: -1;
			background: radial-gradient(
				ellipse 50% 50% at 37% 42%,
				var(--spotlight) 0%,
				transparent 100%
			);
			opacity: 0;
			transition: opacity var(--duration-slow) var(--ease-out);
			pointer-events: none;
		}

		:global(.is-lit) > .print .spotlight {
			opacity: 1;
		}
	}
</style>

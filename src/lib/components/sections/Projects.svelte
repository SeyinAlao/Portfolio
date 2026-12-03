<script lang="ts">
	import { earlierProjects, featuredProjects } from '$lib/data/projects';
	import { onCapableDevice } from '$lib/motion/capable';
	import EarlierWork from '$lib/components/gallery/EarlierWork.svelte';
	import ProjectPrint from '$lib/components/gallery/ProjectPrint.svelte';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';

	const galleryWall = onCapableDevice(() =>
		import('$lib/motion/gallery-wall').then((module) => module.galleryWall)
	);
</script>

<section
	id="projects"
	aria-labelledby="projects-heading"
	class="gallery"
	style="--count: {featuredProjects.length}"
>
	<div class="wall" {@attach galleryWall}>
		<div class="viewport" data-wall-viewport>
			<header class="wall-header">
				<SectionHeading id="projects-heading" label="The Exhibition // Selected works" />
			</header>

			<ol class="track" data-wall-track>
				{#each featuredProjects as project, index (project.slug)}
					<li class="slot" data-print>
						<ProjectPrint {project} {index} />
					</li>
				{/each}
			</ol>
		</div>
	</div>

	<div class="container">
		<EarlierWork projects={earlierProjects} firstIndex={featuredProjects.length} />
	</div>
</section>

<style>
	.gallery {
		--wall-padding: 1.5rem;

		position: relative;
		z-index: 10;
		padding-bottom: 8rem;
		border-top: 1px solid var(--line);
		background-color: var(--bg);
	}

	:global(html:not(.capable)) .gallery {
		content-visibility: auto;
		contain-intrinsic-size: auto 4500px;
	}

	.viewport,
	.container {
		max-width: 1200px;
		margin-inline: auto;
		padding-inline: var(--wall-padding);
	}

	.viewport {
		padding-top: 8rem;
	}

	.track {
		display: flex;
		flex-direction: column;
		gap: 7rem;
	}

	@media (min-width: 48rem) {
		.gallery {
			--wall-padding: 3.25rem;
		}
	}

	@media (min-width: 64rem) {
		.gallery {
			--frame-w: min(52vw, 40rem);
			--placard-w: 16rem;
			--print-gap: 2.5rem;
		}
	}

	@media (min-width: 64rem) and (prefers-reduced-motion: no-preference) {
		:global(html.capable) .gallery {
			--frame-w: min(44vw, (100svh - 15rem) * 1.25);
			--print-w: calc(var(--frame-w) + var(--print-gap) + var(--placard-w));
			--wall-gap: 10vw;
		}

		:global(html.capable) .wall {
			height: calc(100svh + (var(--count) - 1) * (var(--print-w) + var(--wall-gap)));
		}

		:global(html.capable) .viewport {
			position: sticky;
			top: 0;
			max-width: none;
			height: 100svh;
			padding: 0;
			overflow: clip;
			container-type: inline-size;
			background-color: var(--wall);
		}

		:global(html.capable) .wall-header {
			position: absolute;
			top: 6rem;
			left: var(--wall-padding);
			right: var(--wall-padding);
		}

		:global(html.capable) .wall-header > :global(div) {
			margin-bottom: 0;
		}

		:global(html.capable) .track {
			position: relative;
			flex-direction: row;
			align-items: center;
			gap: var(--wall-gap);
			width: max-content;
			height: 100%;
			padding: 7rem calc((100cqw - var(--print-w)) / 2) 0;
		}

		:global(html.capable) .slot {
			flex: none;
			width: var(--print-w);
		}
	}
</style>

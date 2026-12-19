<script lang="ts">
	import { photos } from '$lib/data/photos';
	import { cursorLabel } from '$lib/motion/cursor-label';
	import { reveal } from '$lib/motion/reveal';
	import PhotoViewer from '$lib/components/photos/PhotoViewer.svelte';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';

	let viewer: PhotoViewer;
</script>

<section id="prints" class="section-space" aria-labelledby="prints-heading">
	<div class="wide-column">
		<SectionHeader
			id="prints-heading"
			title="Prints"
			note="Photos from days away from the desk, and one drawing. Open any print to see it larger."
		/>

		<ul class="wall" {@attach cursorLabel}>
			{#each photos as photo, index (photo.slug)}
				<li style="--reveal-index: {index % 3}" data-reveal {@attach reveal}>
					<figure>
						<button
							type="button"
							class="mat"
							aria-label="View {photo.title} larger"
							onclick={() => viewer.show(index)}
							data-cursor="View larger"
						>
							<enhanced:img
								src={photo.picture}
								alt={photo.alt}
								sizes="(min-width: 48rem) 19rem, 45vw"
								loading="lazy"
								decoding="async"
							/>
						</button>
						<figcaption>
							<span>{photo.title}</span>
							<span class="place">{photo.place}</span>
						</figcaption>
					</figure>
				</li>
			{/each}
		</ul>
	</div>

	<PhotoViewer bind:this={viewer} {photos} />
</section>

<style>
	.wall {
		columns: 2;
		column-gap: 1rem;
	}

	li {
		break-inside: avoid;
		padding-bottom: 1.75rem;
	}

	figure {
		display: grid;
		gap: 0.625rem;
	}

	.mat {
		display: block;
		width: 100%;
		padding: 0.5rem;
		border: 1px solid var(--line);
		background-color: var(--paper);
		box-shadow:
			0 1px 2px rgb(40 26 12 / 0.06),
			0 16px 32px -24px rgb(40 26 12 / 0.35);
		cursor: zoom-in;
		transition:
			translate 250ms var(--ease-out),
			box-shadow 250ms var(--ease-out);
	}

	.mat :global(img) {
		display: block;
		width: 100%;
		height: auto;
		background-color: var(--surface);
	}

	figcaption {
		display: grid;
		gap: 0.125rem;
		color: var(--ink);
		font-size: 0.8125rem;
		font-weight: 500;
		line-height: 1.4;
	}

	.place {
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		font-weight: 400;
	}

	@media (min-width: 48rem) {
		.wall {
			columns: 3;
			column-gap: 2rem;
		}

		li {
			padding-bottom: 2.5rem;
		}

		.mat {
			padding: 0.625rem;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.mat:hover {
			translate: 0 -2px;
			box-shadow:
				0 1px 2px rgb(40 26 12 / 0.06),
				0 22px 40px -24px rgb(40 26 12 / 0.45);
		}
	}
</style>

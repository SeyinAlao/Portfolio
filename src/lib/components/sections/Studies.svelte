<script lang="ts">
	import type { Component } from 'svelte';
	import { studies } from '$lib/data/studies';
	import StudyCard from '$lib/components/studies/StudyCard.svelte';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';
	import { nearView } from '$lib/utils/near-view';
	import { ScrollTrack, type ScrollDirection } from '$lib/utils/scroll-track.svelte';

	const track = new ScrollTrack();
	let demos = $state.raw<readonly Component[]>([]);

	const loadDemos = nearView(async () => {
		const modules = await Promise.all(studies.map((study) => study.load()));
		demos = modules.map((module) => module.default);
	});

	const pager: { direction: ScrollDirection; label: string; arrow: string }[] = [
		{ direction: -1, label: 'Previous studies', arrow: 'M10 3.5 5.5 8l4.5 4.5' },
		{ direction: 1, label: 'Next studies', arrow: 'M6 3.5 10.5 8 6 12.5' }
	];
</script>

<section id="studies" class="section-space" aria-labelledby="studies-heading" {@attach loadDemos}>
	<div class="wide-column">
		<SectionHeader
			id="studies-heading"
			title="Studies"
			note="Small interface pieces I build to practise the details. Each one is live, so try it."
		>
			{#snippet actions()}
				<div class="pager">
					{#each pager as { direction, label, arrow } (direction)}
						<button
							type="button"
							aria-label={label}
							aria-controls="studies-track"
							disabled={direction === -1 ? track.atStart : track.atEnd}
							onclick={() => track.step(direction)}
						>
							<svg viewBox="0 0 16 16" aria-hidden="true"><path d={arrow} /></svg>
						</button>
					{/each}
				</div>
			{/snippet}
		</SectionHeader>

		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<ul
			id="studies-track"
			class="track"
			class:fade-start={!track.atStart}
			class:fade-end={!track.atEnd}
			aria-label="Studies"
			tabindex="0"
			{@attach track.attach}
		>
			{#each studies as study, index (study.id)}
				<li><StudyCard {study} demo={demos[index]} /></li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.pager {
		display: flex;
		flex: none;
		gap: 0.5rem;
	}

	.pager button {
		display: grid;
		place-items: center;
		width: 2.25rem;
		aspect-ratio: 1;
		border: 1px solid var(--line);
		border-radius: 50%;
		color: var(--ink-2);
		transition:
			color 200ms ease,
			border-color 200ms ease,
			opacity 200ms ease,
			scale 100ms var(--ease-out);
	}

	.pager button:active:not(:disabled) {
		scale: 0.94;
	}

	.pager button:disabled {
		opacity: 0.35;
		cursor: default;
	}

	.pager svg {
		width: 0.875rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.track {
		--gap: 1.25rem;
		--fade-start: 0rem;
		--fade-end: 0rem;
		display: flex;
		gap: var(--gap);
		overflow-x: auto;
		overscroll-behavior-x: contain;
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
		mask-image: linear-gradient(
			to right,
			transparent,
			black var(--fade-start),
			black calc(100% - var(--fade-end)),
			transparent
		);
	}

	.track::-webkit-scrollbar {
		display: none;
	}

	.track.fade-start {
		--fade-start: 2.5rem;
	}

	.track.fade-end {
		--fade-end: 2.5rem;
	}

	.track:focus-visible {
		outline-offset: 6px;
	}

	li {
		flex: 0 0 min(84%, 19rem);
		scroll-snap-align: start;
	}

	@media (min-width: 48rem) {
		li {
			flex-basis: calc((100% - 2 * var(--gap)) / 2.5);
		}
	}

	@media (min-width: 80rem) {
		li {
			flex-basis: calc((100% - 3 * var(--gap)) / 3.4);
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.pager button:hover:not(:disabled) {
			border-color: var(--ink-4);
			color: var(--ink);
		}
	}
</style>

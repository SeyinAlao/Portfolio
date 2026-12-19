<script lang="ts">
	import { about } from '$lib/data/about';
	import CurrentlyPlacard from '$lib/components/about/CurrentlyPlacard.svelte';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';
</script>

<section id="about" class="section-space" aria-labelledby="about-heading">
	<div class="page-column">
		<SectionHeader id="about-heading" title="About" />

		<div class="prose">
			{#each about as paragraph (paragraph)}
				<p>{paragraph}</p>
			{/each}
		</div>

		<CurrentlyPlacard />
	</div>
</section>

<style>
	.prose {
		display: grid;
		gap: 1.25rem;
		margin-bottom: 2.5rem;
		color: var(--ink-2);
		font-size: 1rem;
		line-height: 1.65;
		text-wrap: pretty;
	}
</style>

<script lang="ts">
	import { studies } from '$lib/data/studies';
	import StudyCard from '$lib/components/studies/StudyCard.svelte';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';
</script>

<section id="studies" class="section-space" aria-labelledby="studies-heading">
	<div class="wide-column">
		<SectionHeader
			id="studies-heading"
			title="Studies"
			note="Small interface pieces I build to practise the details. Each one is live, so try it."
		/>

		<ul>
			{#each studies as study (study.id)}
				<li><StudyCard {study} /></li>
			{/each}
		</ul>
	</div>
</section>

<style>
	ul {
		display: grid;
		gap: 2.5rem 1.5rem;
	}

	@media (min-width: 48rem) {
		ul {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 80rem) {
		ul {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>

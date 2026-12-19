<script lang="ts">
	import { archive, exhibits } from '$lib/data/projects';
	import { cursorLabel } from '$lib/motion/cursor-label';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';
	import Archive from '$lib/components/work/Archive.svelte';
	import ExhibitFrame from '$lib/components/work/ExhibitFrame.svelte';
</script>

<section id="projects" class="section-space" aria-labelledby="work-heading">
	<div class="wide-column">
		<SectionHeader
			id="work-heading"
			title="Selected work"
			note="Five pieces on the wall, this site among them. Older experiments are in the archive below."
		/>

		<ol class="exhibits" {@attach cursorLabel}>
			{#each exhibits as exhibit, index (exhibit.slug)}
				<li><ExhibitFrame {exhibit} {index} /></li>
			{/each}
		</ol>

		<Archive entries={archive} />
	</div>
</section>

<style>
	.exhibits {
		display: grid;
		gap: 4rem;
	}

	@media (min-width: 48rem) {
		.exhibits {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 5rem 2.5rem;
		}

		.exhibits > li:last-child:nth-child(odd) {
			grid-column: 1 / -1;
			justify-self: center;
			width: calc(50% - 1.25rem);
		}
	}
</style>

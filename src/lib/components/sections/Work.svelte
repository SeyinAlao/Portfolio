<script lang="ts">
	import { archive, exhibits, privateWork, thisSite } from '$lib/data/projects';
	import { cursorLabel } from '$lib/motion/cursor-label';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';
	import Archive from '$lib/components/work/Archive.svelte';
	import Colophon from '$lib/components/work/Colophon.svelte';
	import ExhibitFrame from '$lib/components/work/ExhibitFrame.svelte';
	import PrivateWork from '$lib/components/work/PrivateWork.svelte';
</script>

<section id="projects" class="section-space" aria-labelledby="work-heading">
	<div class="wide-column">
		<SectionHeader
			id="work-heading"
			title="Selected work"
			note="The projects I'd show you first, including one I built for FirstBank that hasn't launched yet. Older experiments are further down."
		/>

		<ol class="exhibits" {@attach cursorLabel}>
			{#each exhibits as exhibit, index (exhibit.slug)}
				<li><ExhibitFrame {exhibit} {index} /></li>
			{/each}
		</ol>

		<PrivateWork projects={privateWork} />
		<Archive entries={archive} />
		<Colophon site={thisSite} />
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
	}
</style>

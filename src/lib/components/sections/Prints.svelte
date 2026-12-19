<script lang="ts">
	import { albums } from '$lib/data/photos';
	import { cursorLabel } from '$lib/motion/cursor-label';
	import PhotoFolder from '$lib/components/photos/PhotoFolder.svelte';
	import PhotoViewer from '$lib/components/photos/PhotoViewer.svelte';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';

	let viewer: PhotoViewer;
</script>

<section id="prints" class="section-space" aria-labelledby="prints-heading">
	<div class="wide-column" {@attach cursorLabel}>
		<SectionHeader id="prints-heading" title="Prints" note="Away from the desk." />
		<ul class="shelf">
			{#each albums as album (album.slug)}
				<li><PhotoFolder {album} onopen={() => viewer.show(album)} /></li>
			{/each}
		</ul>
	</div>

	<PhotoViewer bind:this={viewer} />
</section>

<style>
	.shelf {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 15rem));
		gap: 1.5rem;
		padding-top: 3.5rem;
	}

	@media (min-width: 48rem) {
		.shelf {
			gap: 3rem;
		}
	}
</style>

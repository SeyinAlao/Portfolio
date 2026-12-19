<script lang="ts">
	import { photos } from '$lib/data/photos';
	import { cursorLabel } from '$lib/motion/cursor-label';
	import PhotoFolder from '$lib/components/photos/PhotoFolder.svelte';
	import PhotoViewer from '$lib/components/photos/PhotoViewer.svelte';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';

	let viewer: PhotoViewer;
</script>

<section id="prints" class="section-space" aria-labelledby="prints-heading">
	<div class="wide-column" {@attach cursorLabel}>
		<SectionHeader id="prints-heading" title="Prints" note="Away from the desk." />
		<div class="shelf">
			<PhotoFolder {photos} onopen={() => viewer.show()} />
		</div>
	</div>

	<PhotoViewer bind:this={viewer} {photos} />
</section>

<style>
	.shelf {
		padding-top: 3.5rem;
	}
</style>

<script lang="ts">
	import { exhibits } from '$lib/data/projects';
	import { fixtures, pictureLights, placeArt } from './picture-lights.svelte';

	let { lit = false }: { lit?: boolean } = $props();

	const hung = exhibits.flatMap(({ slug, still }) =>
		still && slug in fixtures
			? [{ slug, picture: still.picture, style: placeArt(fixtures[slug].art) }]
			: []
	);
</script>

{#each hung as { slug, picture, style } (slug)}
	<div class="art" class:lit {style} style:opacity={lit ? pictureLights.level(slug) : undefined}>
		<enhanced:img src={picture} alt="" sizes="30vw" decoding="async" />
	</div>
{/each}

<style>
	.art {
		position: absolute;
		top: 0;
		left: 0;
		transform-origin: 0 0;
		mix-blend-mode: multiply;
	}

	:global(html:not(.dark)) .art:not(.lit) {
		filter: sepia(0.12) brightness(1.12) contrast(0.92);
	}

	.lit {
		mix-blend-mode: normal;
		transition: opacity 700ms var(--ease-out);
	}

	.lit::after {
		content: '';
		position: absolute;
		inset: 0;
		background:
			radial-gradient(130% 80% at 50% -12%, rgb(255 242 224 / 0.18), transparent 62%),
			linear-gradient(to bottom, transparent 55%, rgb(30 20 12 / 0.16));
	}

	.art :global(picture),
	.art :global(img) {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>

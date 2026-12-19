<script lang="ts">
	import type { Exhibit } from '$lib/types/content';
	import { playInView } from '$lib/motion/play-in-view';

	let { exhibit }: { exhibit: Exhibit } = $props();
</script>

{#if exhibit.loop}
	<video
		src={exhibit.loop}
		poster={exhibit.still?.picture.img.src}
		aria-label={exhibit.still?.alt ?? exhibit.title}
		muted
		loop
		playsinline
		preload="none"
		{@attach playInView}
	></video>
{:else if exhibit.still}
	<enhanced:img
		class="still"
		src={exhibit.still.picture}
		alt={exhibit.still.alt}
		sizes="(min-width: 48rem) 30rem, 90vw"
		loading="lazy"
		decoding="async"
	/>
{:else}
	<span class="placeholder">{exhibit.title}</span>
{/if}

<style>
	video,
	.still,
	.placeholder {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top;
	}

	.placeholder {
		display: grid;
		place-items: center;
		color: var(--ink-3);
	}
</style>

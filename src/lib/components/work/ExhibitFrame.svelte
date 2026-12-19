<script lang="ts">
	import type { Exhibit } from '$lib/types/content';
	import { reveal } from '$lib/motion/reveal';
	import ExhibitMedia from './ExhibitMedia.svelte';
	import WallLabel from './WallLabel.svelte';

	interface Props {
		exhibit: Exhibit;
		index: number;
	}

	let { exhibit, index }: Props = $props();

	const titleId = $derived(`exhibit-${exhibit.slug}`);
	const primaryLink = $derived(exhibit.links.live ?? exhibit.links.source);
	const number = $derived(String(index + 1).padStart(2, '0'));
</script>

<article
	id="work-{exhibit.slug}"
	class="exhibit"
	aria-labelledby={titleId}
	style="--reveal-index: {index % 2}"
	data-reveal
	{@attach reveal}
>
	<div class="frame">
		{#if primaryLink}
			<a
				class="canvas"
				href={primaryLink}
				target="_blank"
				rel="external noopener noreferrer"
				tabindex="-1"
				data-cursor="Open {exhibit.title}"
			>
				<ExhibitMedia {exhibit} />
			</a>
		{:else}
			<div class="canvas"><ExhibitMedia {exhibit} /></div>
		{/if}
		<p class="proof">{exhibit.proof}</p>
	</div>

	<WallLabel {exhibit} {number} {titleId} />
</article>

<style>
	.exhibit {
		scroll-margin-top: calc(var(--header-height) + 2rem);
		display: grid;
		gap: 1.25rem;
	}

	.frame {
		position: relative;
		padding: 0.75rem;
		border: 1px solid var(--line);
		background-color: var(--paper);
		box-shadow:
			0 1px 2px rgb(40 26 12 / 0.06),
			0 16px 32px -24px rgb(40 26 12 / 0.35);
		transition:
			translate 250ms var(--ease-out),
			box-shadow 250ms var(--ease-out);
	}

	.canvas {
		display: block;
		aspect-ratio: 4 / 3;
		overflow: hidden;
		background-color: var(--surface);
	}

	.proof {
		position: absolute;
		bottom: 1.375rem;
		left: 1.375rem;
		padding: 0.3125rem 0.625rem;
		border-radius: 999px;
		background-color: color-mix(in srgb, var(--paper) 62%, transparent);
		backdrop-filter: blur(14px) saturate(1.6);
		color: var(--ink);
		font-size: 0.75rem;
		font-weight: 500;
		box-shadow:
			0 0 0 1px color-mix(in srgb, var(--line) 80%, transparent),
			inset 0 1px 0 rgb(255 255 255 / 0.18);
		pointer-events: none;
	}

	@media (hover: hover) and (pointer: fine) {
		.frame:has(.canvas:hover) {
			translate: 0 -2px;
			box-shadow:
				0 1px 2px rgb(40 26 12 / 0.06),
				0 22px 40px -24px rgb(40 26 12 / 0.45);
		}
	}
</style>

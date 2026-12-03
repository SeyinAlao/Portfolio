<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Screenshot } from '$lib/data/projects';

	interface Props {
		title: string;
		screenshot?: Screenshot;
		decorative?: boolean;
		loading?: 'lazy' | 'eager';
		class?: string;
		style?: string;
		children?: Snippet;
	}

	let {
		title,
		screenshot,
		decorative = false,
		loading = 'lazy',
		class: className = '',
		style,
		children
	}: Props = $props();
</script>

<figure class="polaroid {className}" {style}>
	<div class="frame">
		<div class="photo">
			{#if screenshot}
				<img
					src={screenshot.src}
					alt={decorative ? '' : screenshot.alt}
					width="1200"
					height="900"
					{loading}
					decoding="async"
				/>
			{:else}
				<div class="placeholder" aria-hidden="true">
					<span>{title}</span>
				</div>
			{/if}
			{@render children?.()}
		</div>
	</div>
</figure>

<style>
	.polaroid {
		container-type: inline-size;
		position: relative;
		margin: 0;
		background-color: var(--paper);
		box-shadow:
			0 1px 1px rgb(40 30 20 / 0.08),
			0 10px 24px -12px rgb(60 40 20 / 0.35);
	}

	.polaroid::after {
		content: '';
		position: absolute;
		inset: 0;
		background-image: var(--noise);
		opacity: 0.06;
		pointer-events: none;
	}

	.frame {
		padding: 5cqi 5cqi 18cqi;
	}

	.photo {
		position: relative;
		aspect-ratio: 4 / 3;
		overflow: hidden;
		background-color: #e9e3d7;
	}

	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top;
	}

	.placeholder {
		display: grid;
		place-items: center;
		height: 100%;
		padding: 8%;
		background-image: repeating-linear-gradient(
			-45deg,
			transparent 0 10px,
			rgb(26 26 26 / 0.035) 10px 11px
		);
	}

	.placeholder span {
		font-family: var(--font-space);
		font-size: clamp(0.75rem, 6cqi, 1.5rem);
		font-weight: 700;
		letter-spacing: -0.01em;
		text-align: center;
		text-transform: uppercase;
		color: rgb(26 26 26 / 0.7);
	}
</style>

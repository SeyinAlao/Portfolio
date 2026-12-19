<script lang="ts">
	import type { Album } from '$lib/types/content';

	interface Props {
		album: Album;
		onopen: () => void;
	}

	const PEEKING = 3;

	let { album, onopen }: Props = $props();

	const peeking = $derived(album.photos.slice(0, PEEKING));
</script>

<button
	type="button"
	class="folder"
	aria-haspopup="dialog"
	aria-label="Open {album.label}, {album.photos.length} photos"
	data-cursor="Open"
	onclick={onopen}
>
	<span class="back" aria-hidden="true"></span>
	<span class="prints" aria-hidden="true">
		{#each peeking as photo (photo.slug)}
			<span class="print">
				<enhanced:img src={photo.picture} alt="" sizes="9rem" loading="lazy" decoding="async" />
			</span>
		{/each}
	</span>
	<span class="front" aria-hidden="true">
		<svg
			viewBox="0 0 24 24"
			width="28"
			height="28"
			fill="none"
			stroke="currentColor"
			stroke-width="1.5"
			stroke-linecap="round"
		>
			{#if album.icon === 'person'}
				<circle cx="12" cy="8" r="3.5" />
				<path d="M5 20a7 7 0 0 1 14 0" />
			{:else}
				<rect x="3.5" y="6.5" width="13" height="11" rx="2" />
				<path d="M7.5 3.5h11a2 2 0 0 1 2 2v9" />
			{/if}
		</svg>
	</span>
	<span class="label">{album.label}</span>
</button>

<style>
	.folder {
		position: relative;
		display: block;
		width: 100%;
		aspect-ratio: 17 / 12;
		margin-bottom: 2.25rem;
		perspective: 800px;
		border-radius: 1rem;
	}

	.label {
		position: absolute;
		top: calc(100% + 0.875rem);
		inset-inline: 0;
		color: var(--ink-3);
		font-size: 0.875rem;
		text-align: center;
		transition: color var(--duration-fast) ease;
	}

	.folder:hover .label,
	.folder:focus-visible .label {
		color: var(--ink);
	}

	.back,
	.front {
		position: absolute;
		inset-inline: 0;
		bottom: 0;
		border-radius: 0.875rem;
	}

	.back {
		top: 0.875rem;
		background-color: color-mix(in srgb, var(--surface) 88%, var(--ink) 12%);
	}

	.back::before {
		content: '';
		position: absolute;
		bottom: 100%;
		left: 0;
		width: 42%;
		height: 1.125rem;
		border-radius: 0.75rem 0.75rem 0 0;
		background-color: inherit;
	}

	.prints {
		position: absolute;
		inset: 0;
	}

	.print {
		--x: 0rem;
		--y: 0rem;
		--turn: 0deg;
		position: absolute;
		bottom: 40%;
		left: 50%;
		width: 52%;
		aspect-ratio: 4 / 3;
		overflow: hidden;
		border: 3px solid var(--paper);
		border-radius: 0.375rem;
		box-shadow: 0 6px 16px -8px rgb(20 14 8 / 0.45);
		translate: calc(-50% + var(--x)) var(--y);
		rotate: var(--turn);
		transition:
			translate 450ms var(--ease-out),
			rotate 450ms var(--ease-out);
	}

	.print:nth-child(1) {
		--x: -2.25rem;
		--turn: -7deg;
	}

	.print:nth-child(2) {
		--y: -0.25rem;
		--turn: 2deg;
	}

	.print:nth-child(3) {
		--x: 2.25rem;
		--turn: 8deg;
	}

	.print :global(img) {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.front {
		display: grid;
		place-items: center;
		height: 72%;
		border: 1px solid var(--line);
		background: linear-gradient(to bottom, var(--paper), var(--surface));
		color: var(--ink-4);
		box-shadow:
			0 -1px 0 color-mix(in srgb, var(--paper) 60%, transparent) inset,
			0 16px 32px -24px rgb(40 26 12 / 0.45);
		transform-origin: bottom;
		transition: transform 450ms var(--ease-out);
	}

	.folder:focus-visible .print:nth-child(1),
	.folder:hover .print:nth-child(1) {
		--x: -4.5rem;
		--y: -2.25rem;
		--turn: -14deg;
	}

	.folder:focus-visible .print:nth-child(2),
	.folder:hover .print:nth-child(2) {
		--y: -3rem;
		--turn: 1deg;
	}

	.folder:focus-visible .print:nth-child(3),
	.folder:hover .print:nth-child(3) {
		--x: 4.5rem;
		--y: -2.25rem;
		--turn: 14deg;
	}

	.folder:focus-visible .front,
	.folder:hover .front {
		transform: rotateX(-14deg);
	}

	.folder:active .front {
		transform: rotateX(-22deg);
	}
</style>

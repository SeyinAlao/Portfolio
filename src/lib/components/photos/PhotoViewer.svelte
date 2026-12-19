<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import type { Photo } from '$lib/types/content';

	let { photos }: { photos: readonly Photo[] } = $props();

	let dialog: HTMLDialogElement;
	let index = $state(0);

	const photo = $derived(photos[index]);

	export function show(at: number) {
		index = at;
		dialog.showModal();
	}

	function step(by: number) {
		index = (index + by + photos.length) % photos.length;
	}

	const handleInput: Attachment<HTMLDialogElement> = (node) => {
		const onKeydown = (event: KeyboardEvent) => {
			if (event.key === 'ArrowRight') step(1);
			else if (event.key === 'ArrowLeft') step(-1);
		};
		const onClick = (event: MouseEvent) => {
			if (event.target === node) node.close();
		};
		node.addEventListener('keydown', onKeydown);
		node.addEventListener('click', onClick);
		return () => {
			node.removeEventListener('keydown', onKeydown);
			node.removeEventListener('click', onClick);
		};
	};
</script>

<dialog bind:this={dialog} aria-labelledby="viewer-title" {@attach handleInput}>
	<div class="sheet">
		<figure>
			{#key photo.slug}
				<enhanced:img
					src={photo.picture}
					alt={photo.alt}
					sizes="(min-width: 64rem) 56rem, 100vw"
					decoding="async"
				/>
			{/key}
			<figcaption>
				<span id="viewer-title">{photo.title}</span>
				<span class="meta">{photo.place} · {index + 1} of {photos.length}</span>
			</figcaption>
		</figure>

		<div class="controls">
			<button type="button" onclick={() => step(-1)}>
				<span aria-hidden="true">←</span> Previous
			</button>
			<button type="button" onclick={() => step(1)}>
				Next <span aria-hidden="true">→</span>
			</button>
			<button type="button" class="close" onclick={() => dialog.close()}>Close</button>
		</div>
	</div>
</dialog>

<style>
	dialog {
		max-width: min(100vw - 2rem, 60rem);
		max-height: calc(100dvh - 2rem);
		margin: auto;
		padding: 0;
		border: 1px solid var(--line);
		background-color: var(--paper);
		color: var(--ink);
		box-shadow: 0 24px 64px -24px rgb(20 14 8 / 0.5);
	}

	dialog::backdrop {
		background-color: rgb(18 17 15 / 0.72);
		backdrop-filter: blur(4px);
	}

	dialog[open] {
		animation: hang 300ms var(--ease-out);
	}

	@keyframes hang {
		from {
			opacity: 0;
			translate: 0 8px;
		}
	}

	.sheet {
		display: grid;
		gap: 1rem;
		padding: 0.75rem 0.75rem 1rem;
	}

	figure {
		display: grid;
		gap: 0.75rem;
	}

	figure :global(img) {
		display: block;
		width: auto;
		max-width: 100%;
		height: auto;
		max-height: calc(100dvh - 9rem);
		margin-inline: auto;
		background-color: var(--surface);
	}

	figcaption {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.25rem 1rem;
		font-size: 0.875rem;
		font-weight: 500;
	}

	.meta {
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 400;
	}

	.controls {
		display: flex;
		gap: 0.5rem;
	}

	button {
		padding: 0.375rem 0.75rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		color: var(--ink-2);
		font-size: 0.8125rem;
		transition:
			color var(--duration-fast) ease,
			border-color var(--duration-fast) ease,
			scale var(--duration-press) ease;
	}

	button:active {
		scale: 0.97;
	}

	.close {
		margin-left: auto;
	}

	@media (hover: hover) and (pointer: fine) {
		button:hover {
			border-color: var(--ink-3);
			color: var(--ink);
		}
	}

	:global(html:has(dialog[open])) {
		overflow: hidden;
	}
</style>

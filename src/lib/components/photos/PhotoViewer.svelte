<script lang="ts">
	import { tick } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import type { Album } from '$lib/types/content';

	const SWIPE_DISTANCE_PX = 48;

	let dialog: HTMLDialogElement;
	let album = $state.raw<Album>();
	let index = $state(0);

	const photos = $derived(album?.photos ?? []);
	const photo = $derived(photos.at(index));

	export async function show(next: Album) {
		album = next;
		index = 0;
		await tick();
		dialog.showModal();
	}

	function step(by: number) {
		index = (index + by + photos.length) % photos.length;
	}

	const handleKeys: Attachment<HTMLDialogElement> = (node) => {
		const onKeydown = (event: KeyboardEvent) => {
			if (event.key === 'ArrowRight') step(1);
			else if (event.key === 'ArrowLeft') step(-1);
		};
		node.addEventListener('keydown', onKeydown);
		return () => node.removeEventListener('keydown', onKeydown);
	};

	const handleStage: Attachment<HTMLElement> = (node) => {
		let startX: number | null = null;

		const onPointerDown = (event: PointerEvent) => {
			startX = event.clientX;
		};
		const onPointerUp = (event: PointerEvent) => {
			if (startX === null) return;
			const distance = event.clientX - startX;
			startX = null;
			if (Math.abs(distance) >= SWIPE_DISTANCE_PX) step(distance < 0 ? 1 : -1);
			else if (event.target === node) dialog.close();
		};

		node.addEventListener('pointerdown', onPointerDown);
		node.addEventListener('pointerup', onPointerUp);
		return () => {
			node.removeEventListener('pointerdown', onPointerDown);
			node.removeEventListener('pointerup', onPointerUp);
		};
	};
</script>

<dialog bind:this={dialog} aria-label={album?.label} {@attach handleKeys}>
	<button type="button" class="glass close" aria-label="Close" onclick={() => dialog.close()}>
		<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.75">
			<path d="M6 6l12 12M18 6 6 18" stroke-linecap="round" />
		</svg>
	</button>

	<div class="stage" {@attach handleStage}>
		<button type="button" class="glass step" aria-label="Previous photo" onclick={() => step(-1)}>
			<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor">
				<path d="m14.5 6-6 6 6 6" stroke-width="1.75" stroke-linecap="round" />
			</svg>
		</button>

		{#if photo}
			{#key photo.slug}
				<enhanced:img
					class="shown"
					src={photo.picture}
					alt={photo.alt}
					sizes="(min-width: 64rem) 48rem, 100vw"
					decoding="async"
					draggable="false"
				/>
			{/key}
		{/if}

		<button type="button" class="glass step" aria-label="Next photo" onclick={() => step(1)}>
			<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor">
				<path d="m9.5 6 6 6-6 6" stroke-width="1.75" stroke-linecap="round" />
			</svg>
		</button>
	</div>

	<p class="sr-only" aria-live="polite">Photo {index + 1} of {photos.length}</p>

	<div class="glass strip" role="group" aria-label="Choose a photo">
		{#each photos as item, position (item.slug)}
			<button
				type="button"
				class="thumb"
				aria-label="Photo {position + 1} of {photos.length}"
				aria-current={position === index ? 'true' : undefined}
				onclick={() => (index = position)}
			>
				<enhanced:img src={item.picture} alt="" sizes="3.5rem" loading="lazy" decoding="async" />
			</button>
		{/each}
	</div>
</dialog>

<style>
	dialog {
		width: 100%;
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0;
		padding: 1rem;
		border: none;
		background-color: color-mix(in srgb, var(--bg) 42%, transparent);
		backdrop-filter: blur(28px) saturate(1.4);
		color: var(--ink);
	}

	dialog[open] {
		display: grid;
		grid-template-rows: auto minmax(0, 1fr) auto;
		justify-items: center;
		gap: 1rem;
		animation: fade 300ms var(--ease-out);
	}

	dialog::backdrop {
		background: transparent;
	}

	.glass {
		border: 1px solid color-mix(in srgb, var(--paper) 55%, transparent);
		background-color: color-mix(in srgb, var(--paper) 38%, transparent);
		backdrop-filter: blur(14px) saturate(1.5);
		box-shadow:
			inset 0 1px 0 color-mix(in srgb, white 35%, transparent),
			0 12px 32px -16px rgb(20 14 8 / 0.45);
	}

	.close,
	.step {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 999px;
		color: var(--ink);
		transition: scale var(--duration-press) ease;
	}

	.close {
		justify-self: end;
	}

	.close:active,
	.step:active {
		scale: 0.94;
	}

	.stage {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 1.5rem;
		width: min(100%, 60rem);
		min-height: 0;
		touch-action: pan-y;
	}

	.stage :global(.shown) {
		justify-self: center;
		width: auto;
		max-width: 100%;
		height: auto;
		max-height: calc(100dvh - 12rem);
		border-radius: 0.875rem;
		box-shadow: 0 32px 64px -32px rgb(20 14 8 / 0.6);
		user-select: none;
		animation: settle 350ms var(--ease-out);
	}

	.strip {
		display: flex;
		gap: 0.375rem;
		max-width: 100%;
		padding: 0.375rem;
		overflow-x: auto;
		border-radius: 1rem;
		scrollbar-width: none;
	}

	.thumb {
		flex: none;
		width: 3.5rem;
		height: 2.75rem;
		overflow: hidden;
		border-radius: 0.625rem;
		opacity: 0.55;
		transition:
			opacity var(--duration-fast) ease,
			scale var(--duration-press) ease;
	}

	.thumb[aria-current='true'] {
		opacity: 1;
		box-shadow: 0 0 0 2px var(--paper);
	}

	.thumb :global(img) {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.thumb:active {
		scale: 0.95;
	}

	@keyframes fade {
		from {
			opacity: 0;
		}
	}

	@keyframes settle {
		from {
			opacity: 0;
			scale: 0.97;
		}
	}

	@media (max-width: 47.99rem) {
		.stage {
			grid-template-columns: minmax(0, 1fr);
		}

		.step {
			display: none;
		}
	}

	@media (hover: hover) and (pointer: fine) {
		.thumb:hover {
			opacity: 1;
		}
	}

	:global(html:has(dialog[open])) {
		overflow: hidden;
	}
</style>

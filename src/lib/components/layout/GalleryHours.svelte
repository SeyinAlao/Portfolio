<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { GALLERY_CITY, galleryHours, msUntilNextMinute } from '$lib/utils/gallery-hours';

	let { compact = false }: { compact?: boolean } = $props();

	let now = $state<Date | null>(null);
	const hours = $derived(now && galleryHours(now));

	const clock: Attachment = () => {
		let timer: ReturnType<typeof setTimeout>;
		const update = () => {
			const current = new Date();
			now = current;
			timer = setTimeout(update, msUntilNextMinute(current));
		};
		update();
		return () => clearTimeout(timer);
	};
</script>

<p class="gallery-hours" {@attach clock}>
	{#if hours}
		<span class="dot" class:open={hours.open} aria-hidden="true"></span>
		{#if compact}
			<span>
				<span class="sr-only">Gallery {hours.open ? 'open' : 'closed'} ·</span>
				{hours.time} in {GALLERY_CITY}
			</span>
		{:else}
			<span>
				Gallery {hours.open ? 'open' : 'closed'} · {hours.time} in {GALLERY_CITY}{#if !hours.open}.
					<a href="#contact">Leave a note at the desk</a>{/if}
			</span>
		{/if}
	{/if}
</p>

<style>
	.gallery-hours {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
		min-height: 1lh;
		color: var(--ink-3);
		font-size: 0.8125rem;
		line-height: 1.5;
		font-variant-numeric: tabular-nums;
	}

	.dot {
		flex: none;
		width: 0.375rem;
		aspect-ratio: 1;
		border-radius: 50%;
		background-color: var(--ink-4);
		translate: 0 -0.1em;
	}

	.dot.open {
		background-color: var(--green);
	}

	a {
		color: var(--ink-2);
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-underline-offset: 0.2em;
		transition: text-decoration-color 200ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		a:hover {
			text-decoration-color: currentColor;
		}
	}
</style>

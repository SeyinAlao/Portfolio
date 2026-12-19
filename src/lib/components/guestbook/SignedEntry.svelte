<script lang="ts">
	import type { GuestbookEntry } from '$lib/guestbook/types';
	import { formatSigned } from '$lib/utils/dates';

	let { entry }: { entry: GuestbookEntry } = $props();
</script>

<div class="entry">
	<time datetime={entry.signedAt}>{formatSigned(entry.signedAt)}</time>
	<div class="body">
		<p class="note">{entry.note}</p>
		<p class="signature">
			{entry.name}{#if entry.from}<span class="from">{` · ${entry.from}`}</span>{/if}
		</p>
	</div>
</div>

<style>
	.entry {
		display: grid;
		gap: 0.5rem;
		padding-block: 1.125rem;
	}

	@media (min-width: 36rem) {
		.entry {
			grid-template-columns: 7rem minmax(0, 1fr);
			column-gap: 1.5rem;
		}
	}

	time {
		padding-top: 0.1875rem;
		color: var(--ink-4);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		white-space: nowrap;
	}

	.body {
		display: grid;
		gap: 0.375rem;
	}

	.note {
		color: var(--ink);
		font-size: 0.9375rem;
		line-height: 1.55;
		overflow-wrap: anywhere;
		text-wrap: pretty;
	}

	.signature {
		color: var(--ink-2);
		font-size: 0.8125rem;
		font-weight: 500;
		overflow-wrap: anywhere;
	}

	.from {
		color: var(--ink-3);
		font-weight: 400;
	}
</style>

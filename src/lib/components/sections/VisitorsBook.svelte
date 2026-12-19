<script lang="ts">
	import SignatureForm from '$lib/components/guestbook/SignatureForm.svelte';
	import SignedEntry from '$lib/components/guestbook/SignedEntry.svelte';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';
	import { fetchShelf } from '$lib/guestbook/client';
	import type { GuestbookEntry } from '$lib/guestbook/types';
	import { nearView } from '$lib/utils/near-view';

	type Shelf =
		| { state: 'waiting' }
		| { state: 'open'; entries: GuestbookEntry[] }
		| { state: 'closed' }
		| { state: 'unreachable' };

	let shelf = $state<Shelf>({ state: 'waiting' });
	let freshId = $state<string | null>(null);

	const loadShelf = nearView(async () => {
		const response = await fetchShelf();
		if (!response) shelf = { state: 'unreachable' };
		else shelf = response.open ? { state: 'open', entries: response.entries } : { state: 'closed' };
	});

	function hang(entry: GuestbookEntry) {
		if (shelf.state !== 'open') return;
		shelf.entries = [entry, ...shelf.entries];
		freshId = entry.id;
	}
</script>

<section
	id="visitors-book"
	class="section-space"
	aria-labelledby="visitors-book-heading"
	{@attach loadShelf}
>
	<div class="page-column">
		<SectionHeader
			id="visitors-book-heading"
			title="Visitors’ book"
			note="If you came through, sign the book on your way out. A line is plenty."
		/>

		{#if shelf.state === 'open'}
			<SignatureForm onsigned={hang} />

			{#if shelf.entries.length > 0}
				<ol aria-label="Signatures, newest first">
					{#each shelf.entries as entry (entry.id)}
						<li class:fresh={entry.id === freshId}><SignedEntry {entry} /></li>
					{/each}
				</ol>
			{:else}
				<p class="quiet empty">No one has signed yet. The first line is yours.</p>
			{/if}
		{:else if shelf.state === 'closed'}
			<p class="quiet">The book opens soon.</p>
		{:else if shelf.state === 'unreachable'}
			<p class="quiet">The book couldn’t be opened just now.</p>
		{/if}
	</div>
</section>

<style>
	section {
		padding-top: 0;
	}

	ol {
		margin-top: 3rem;
		border-top: 1px solid var(--line);
	}

	li {
		border-bottom: 1px solid var(--line);
	}

	:global(html.motion) li.fresh {
		overflow: clip;
		transition:
			height 500ms var(--ease-out),
			opacity 500ms var(--ease-out),
			filter 500ms var(--ease-out);

		@starting-style {
			height: 0;
			opacity: 0;
			filter: blur(4px);
		}
	}

	.quiet {
		color: var(--ink-3);
		font-size: 0.875rem;
	}

	.empty {
		margin-top: 3rem;
	}
</style>

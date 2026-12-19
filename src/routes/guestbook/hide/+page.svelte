<script lang="ts">
	import SignedEntry from '$lib/components/guestbook/SignedEntry.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Take down a note | Visitors’ book</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="section-space" aria-labelledby="hide-heading">
	<div class="page-column">
		<p class="eyebrow">Visitors’ book</p>

		{#if form?.hidden}
			<h1 id="hide-heading">Taken off the wall.</h1>
			<p class="quiet">Visitors stop seeing it within a minute.</p>
		{:else}
			<h1 id="hide-heading">Take this note down?</h1>
			<div class="entry"><SignedEntry entry={data.entry} /></div>

			<form method="POST">
				<input type="hidden" name="note" value={data.entry.id} />
				<input type="hidden" name="sig" value={data.signature} />
				<button type="submit">Take it down</button>
			</form>

			{#if form && !form.hidden}
				<p class="quiet" role="alert">This link didn’t work. Open it again from the email.</p>
			{/if}
		{/if}
	</div>
</section>

<style>
	.eyebrow {
		margin-bottom: 0.75rem;
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	h1 {
		color: var(--ink);
		font-size: 1.75rem;
		font-weight: 500;
		letter-spacing: -0.025em;
	}

	.entry {
		margin-block: 2rem;
		border-block: 1px solid var(--line);
	}

	button {
		padding: 0.75rem 1.25rem;
		border-radius: 999px;
		background-color: var(--ink);
		color: var(--bg);
		font-size: 0.875rem;
		font-weight: 500;
		transition: scale 100ms var(--ease-out);
	}

	button:active {
		scale: 0.97;
	}

	.quiet {
		margin-top: 1rem;
		color: var(--ink-3);
		font-size: 0.9375rem;
	}
</style>

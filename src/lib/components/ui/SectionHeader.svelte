<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		title: string;
		note?: string;
		actions?: Snippet;
	}

	let { id, title, note, actions }: Props = $props();
</script>

<header>
	<div class="text">
		<h2 {id}>{title}</h2>
		{#if note}<p>{note}</p>{/if}
	</div>
	{@render actions?.()}
</header>

<style>
	header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.5rem;
		margin-bottom: 2.5rem;
	}

	.text {
		display: grid;
		gap: 0.375rem;
	}

	h2 {
		color: var(--ink);
		font-size: 1rem;
		font-weight: 500;
		letter-spacing: -0.01em;
	}

	p {
		max-width: 34rem;
		color: var(--ink-3);
		font-size: 0.9375rem;
		line-height: 1.55;
	}
</style>

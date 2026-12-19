<script lang="ts">
	interface Props {
		id: string;
		title: string;
		note?: string;
	}

	let { id, title, note }: Props = $props();
</script>

<header>
	<h2 {id}>{title}</h2>
	{#if note}<p>{note}</p>{/if}
</header>

<style>
	header {
		display: grid;
		gap: 0.375rem;
		margin-bottom: 2.5rem;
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

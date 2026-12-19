<script lang="ts">
	import { currently } from '$lib/data/currently';
	import { formatMonth, isoMonth } from '$lib/utils/dates';
</script>

<aside aria-labelledby="currently-heading">
	<header>
		<h3 id="currently-heading">Currently</h3>
		<p>
			Updated <time datetime={isoMonth(currently.updated)}>{formatMonth(currently.updated)}</time>
		</p>
	</header>

	<dl>
		{#each currently.entries as entry (entry.label)}
			<div>
				<dt>{entry.label}</dt>
				<dd>{entry.value}</dd>
			</div>
		{/each}
	</dl>
</aside>

<style>
	aside {
		padding: 1.25rem;
		border-radius: 0.75rem;
		background-color: var(--surface);
	}

	header {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1rem;
	}

	h3 {
		color: var(--ink);
		font-size: 0.9375rem;
		font-weight: 500;
	}

	header p {
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
	}

	dl {
		display: grid;
		gap: 0.75rem;
	}

	dl div {
		display: grid;
		gap: 0.125rem;
	}

	@media (min-width: 40rem) {
		dl div {
			grid-template-columns: 7rem minmax(0, 1fr);
			gap: 1rem;
		}
	}

	dt {
		color: var(--ink-3);
		font-size: 0.875rem;
	}

	dd {
		color: var(--ink);
		font-size: 0.875rem;
		line-height: 1.5;
	}
</style>

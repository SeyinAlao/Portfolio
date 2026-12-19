<script lang="ts">
	import { currently } from '$lib/data/currently';
	import { formatMonth, isoMonth } from '$lib/utils/dates';
</script>

<aside class="placard" aria-labelledby="currently-heading">
	<header class="header">
		<h3 id="currently-heading" class="heading">Currently</h3>
		<p class="updated">
			Updated <time datetime={isoMonth(currently.updated)}>{formatMonth(currently.updated)}</time>
		</p>
	</header>

	<dl class="entries">
		{#each currently.entries as entry (entry.label)}
			<div class="entry">
				<dt class="label">{entry.label}</dt>
				<dd class="value">{entry.value}</dd>
			</div>
		{/each}
	</dl>
</aside>

<style>
	.placard {
		padding: 1.25rem 1.25rem 1.375rem;
		border: 1px solid var(--line);
		background-color: var(--paper);
		box-shadow: 0 10px 22px -18px rgb(40 26 12 / 0.45);
	}

	:global(html.dark) .placard {
		background-color: #161412;
	}

	.header {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 0.875rem;
		border-bottom: 1px solid var(--line);
	}

	.heading,
	.updated,
	.label {
		font-family: var(--font-mono);
		font-size: 0.625rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
	}

	.heading {
		font-weight: 700;
		color: var(--ink);
	}

	.updated,
	.label {
		color: var(--ink-3);
	}

	.entries {
		display: grid;
		gap: 1rem;
		margin-top: 1rem;
	}

	.value {
		margin-top: 0.25rem;
		font-size: 0.875rem;
		line-height: 1.5;
		color: var(--ink);
	}
</style>

<script lang="ts">
	import type { ArchiveEntry } from '$lib/types/content';

	let { entries }: { entries: readonly ArchiveEntry[] } = $props();
</script>

<section class="archive" aria-labelledby="archive-heading">
	<h3 id="archive-heading">From the archive</h3>

	<ul>
		{#each entries as entry (entry.title)}
			<li class="card">
				<p class="meta">
					<span>{entry.year}</span>
					<span class="status" data-status={entry.status}>{entry.status}</span>
				</p>
				<h4>
					{#if entry.url}
						<a href={entry.url} target="_blank" rel="external noopener noreferrer">
							{entry.title}<span aria-hidden="true"> ↗</span>
						</a>
					{:else}
						{entry.title}
					{/if}
				</h4>
				<p class="summary">{entry.summary}</p>
				<p class="medium">{entry.medium.join(' · ')}</p>
			</li>
		{/each}
	</ul>
</section>

<style>
	.archive {
		margin-top: 5rem;
	}

	h3 {
		margin-bottom: 1.25rem;
		color: var(--ink-3);
		font-size: 0.9375rem;
		font-weight: 500;
	}

	ul {
		display: grid;
		gap: 0.75rem;
	}

	@media (min-width: 48rem) {
		ul {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	.card {
		position: relative;
		display: grid;
		align-content: start;
		gap: 0.375rem;
		padding: 1rem 1.125rem;
		border: 1px solid var(--line);
		border-radius: 0.5rem;
		transition: border-color 200ms ease;
	}

	.meta {
		display: flex;
		justify-content: space-between;
		color: var(--ink-4);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
	}

	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
	}

	.status::before {
		content: '';
		width: 0.375rem;
		aspect-ratio: 1;
		border-radius: 50%;
		background-color: var(--ink-4);
	}

	.status[data-status='Live']::before {
		background-color: var(--green);
	}

	h4 {
		color: var(--ink);
		font-size: 0.9375rem;
		font-weight: 500;
	}

	h4 a::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
	}

	.summary {
		color: var(--ink-2);
		font-size: 0.875rem;
		line-height: 1.5;
	}

	.medium {
		color: var(--ink-3);
		font-size: 0.8125rem;
	}

	@media (hover: hover) and (pointer: fine) {
		.card:has(a:hover) {
			border-color: var(--ink-4);
		}
	}
</style>

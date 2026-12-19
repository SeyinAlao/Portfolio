<script lang="ts">
	import { writing, writingInProgress } from '$lib/data/writing';
	import { formatPublished } from '$lib/utils/dates';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';

	const formatList = new Intl.ListFormat('en-GB', { type: 'conjunction' });
	const upNext = formatList.format(writingInProgress.map((topic) => topic.toLowerCase()));
</script>

<section id="writing" class="section-space" aria-labelledby="writing-heading">
	<div class="page-column">
		<SectionHeader
			id="writing-heading"
			title="Reading room"
			note="Notes on what I build and what it taught me."
		/>

		<ol>
			{#each writing as piece (piece.url)}
				<li>
					<a href={piece.url} target="_blank" rel="external noopener noreferrer">
						<span class="title">{piece.title}</span>
						<span class="meta">
							<time datetime={piece.published}>{formatPublished(piece.published)}</time>
							<span>{piece.topic} · {piece.outlet}<span aria-hidden="true"> ↗</span></span>
						</span>
					</a>
				</li>
			{/each}
		</ol>

		{#if writingInProgress.length > 0}
			<p class="next">On the desk next: pieces on {upNext}.</p>
		{/if}
	</div>
</section>

<style>
	ol {
		border-top: 1px solid var(--line);
	}

	li {
		border-bottom: 1px solid var(--line);
	}

	a {
		display: grid;
		gap: 0.375rem;
		padding-block: 1rem;
	}

	.title {
		color: var(--ink);
		font-size: 0.9375rem;
		font-weight: 500;
		line-height: 1.45;
		text-wrap: pretty;
		transition: color 200ms ease;
	}

	.meta {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.75rem;
	}

	.next {
		margin-top: 1.25rem;
		color: var(--ink-3);
		font-size: 0.875rem;
	}

	@media (hover: hover) and (pointer: fine) {
		ol:has(a:hover) .title {
			color: var(--ink-3);
		}

		ol a:hover .title {
			color: var(--ink);
		}
	}
</style>

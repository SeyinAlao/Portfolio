<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Exhibit } from '$lib/types/content';

	interface Props {
		exhibit: Exhibit;
		number: string;
		titleId: string;
	}

	let { exhibit, number, titleId }: Props = $props();
</script>

<div class="wall-label">
	<p class="meta">
		<span>No. {number}</span>
		<span>{exhibit.year}</span>
	</p>
	<h3 id={titleId}>{exhibit.title}</h3>
	<p class="summary">{exhibit.summary}</p>
	<p class="medium">{exhibit.medium.join(' · ')}</p>

	<ul class="links">
		{#if exhibit.caseStudy}
			<li>
				<a href={resolve('/work/[slug]', { slug: exhibit.slug })}>
					Case study<span class="sr-only"> for {exhibit.title}</span>
				</a>
			</li>
		{/if}
		{#if exhibit.links.live}
			<li>
				<a href={exhibit.links.live} target="_blank" rel="external noopener noreferrer">
					Visit<span class="sr-only"> {exhibit.title}</span><span aria-hidden="true"> ↗</span>
				</a>
			</li>
		{/if}
		{#if exhibit.links.source}
			<li>
				<a href={exhibit.links.source} target="_blank" rel="external noopener noreferrer">
					Source<span class="sr-only"> code for {exhibit.title}</span><span aria-hidden="true">
						↗</span
					>
				</a>
			</li>
		{/if}
	</ul>
</div>

<style>
	.wall-label {
		display: grid;
		gap: 0.5rem;
	}

	.meta {
		display: flex;
		justify-content: space-between;
		color: var(--ink-4);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.04em;
	}

	h3 {
		color: var(--ink);
		font-size: 1rem;
		font-weight: 500;
		letter-spacing: -0.01em;
	}

	.summary {
		color: var(--ink-2);
		font-size: 0.9375rem;
		line-height: 1.55;
		text-wrap: pretty;
	}

	.medium {
		color: var(--ink-3);
		font-size: 0.8125rem;
	}

	.links {
		display: flex;
		gap: 1.25rem;
		margin-top: 0.25rem;
		font-size: 0.875rem;
	}

	.links a {
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-underline-offset: 0.25em;
		transition: text-decoration-color 200ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.links a:hover {
			text-decoration-color: currentColor;
		}
	}
</style>

<script lang="ts">
	import type { Exhibit } from '$lib/types/content';

	let { site }: { site: Exhibit } = $props();
</script>

<section id="work-{site.slug}" class="colophon" aria-labelledby="colophon-heading">
	<h3 id="colophon-heading">About this site</h3>
	<p>{site.summary}</p>
	<p class="medium">
		{site.medium.join(' · ')}
		{#if site.links.source}
			·
			<a href={site.links.source} target="_blank" rel="external noopener noreferrer">
				Source<span class="sr-only"> code for {site.title}</span><span aria-hidden="true"> ↗</span>
			</a>
		{/if}
	</p>
</section>

<style>
	.colophon {
		scroll-margin-top: calc(var(--header-height) + 2rem);
		display: grid;
		gap: 0.5rem;
		max-width: 40rem;
		margin-top: 3.5rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
		color: var(--ink-2);
		font-size: 0.9375rem;
		line-height: 1.6;
	}

	h3 {
		color: var(--ink-3);
		font-weight: 500;
	}

	.medium {
		color: var(--ink-4);
		font-size: 0.8125rem;
	}

	a {
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-underline-offset: 0.2em;
	}
</style>

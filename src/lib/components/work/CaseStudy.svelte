<script lang="ts">
	import { resolve } from '$app/paths';
	import type { CaseStudy, Exhibit } from '$lib/types/content';

	interface Props {
		study: CaseStudy;
		exhibit: Exhibit;
	}

	let { study, exhibit }: Props = $props();
</script>

<article class="case-study page-column" aria-labelledby="case-study-title">
	<a class="back" href="{resolve('/')}#work-{exhibit.slug}"
		><span aria-hidden="true">←</span> Back to the work</a
	>

	<header>
		<p class="meta">Case study · {exhibit.year}</p>
		<h1 id="case-study-title">{exhibit.title}</h1>
		<p class="intro">{study.intro}</p>
		<p class="medium">{exhibit.medium.join(' · ')}</p>
		<ul class="links">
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
	</header>

	{#if exhibit.still}
		<figure class="frame">
			<enhanced:img
				src={exhibit.still.picture}
				alt={exhibit.still.alt}
				sizes="(min-width: 48rem) 40rem, 90vw"
				fetchpriority="high"
			/>
		</figure>
	{/if}

	{#each study.sections as section (section.heading)}
		<section class="part">
			<h2>{section.heading}</h2>
			{#each section.paragraphs as paragraph (paragraph)}
				<p>{paragraph}</p>
			{/each}
		</section>
	{/each}

	<a class="back end" href="{resolve('/')}#work-{exhibit.slug}"
		><span aria-hidden="true">←</span> Back to the work</a
	>
</article>

<style>
	.case-study {
		display: grid;
		gap: 2.5rem;
		padding-top: calc(var(--header-height) + 3rem);
		padding-bottom: 5rem;
	}

	@media (min-width: 64rem) {
		.case-study {
			padding-top: 5rem;
		}
	}

	.back {
		justify-self: start;
		color: var(--ink-3);
		font-size: 0.875rem;
		transition: color 200ms ease;
	}

	header {
		display: grid;
		gap: 1rem;
	}

	.meta {
		color: var(--ink-4);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	h1 {
		font-size: 2.25rem;
		font-weight: 500;
		line-height: 1.1;
		letter-spacing: -0.02em;
	}

	.intro {
		color: var(--ink-2);
		font-size: 1.0625rem;
		line-height: 1.6;
		text-wrap: pretty;
	}

	.medium {
		color: var(--ink-3);
		font-size: 0.875rem;
	}

	.links {
		display: flex;
		gap: 1.25rem;
		font-size: 0.9375rem;
	}

	.links a {
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-underline-offset: 0.25em;
		transition: text-decoration-color 200ms ease;
	}

	.frame {
		padding: 0.75rem;
		border: 1px solid var(--line);
		background-color: var(--paper);
		box-shadow:
			0 1px 2px rgb(40 26 12 / 0.06),
			0 16px 32px -24px rgb(40 26 12 / 0.35);
	}

	.frame :global(img) {
		display: block;
		width: 100%;
		height: auto;
	}

	.part {
		display: grid;
		gap: 0.875rem;
	}

	h2 {
		color: var(--ink);
		font-size: 1.125rem;
		font-weight: 500;
		letter-spacing: -0.01em;
	}

	.part p {
		color: var(--ink-2);
		font-size: 1rem;
		line-height: 1.65;
		text-wrap: pretty;
	}

	@media (hover: hover) and (pointer: fine) {
		.back:hover {
			color: var(--ink);
		}

		.links a:hover {
			text-decoration-color: currentColor;
		}
	}

	@media (min-width: 48rem) {
		h1 {
			font-size: 3rem;
		}
	}
</style>

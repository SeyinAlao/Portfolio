<script lang="ts">
	import type { ProjectLinks } from '$lib/data/projects';

	interface Props {
		titleId: string;
		catalogue: string;
		title: string;
		year: string;
		medium: readonly string[];
		description: string;
		notes: readonly string[];
		links: ProjectLinks;
	}

	let { titleId, catalogue, title, year, medium, description, notes, links }: Props = $props();
</script>

<div class="placard">
	<p class="catalogue">Cat. No. {catalogue}</p>
	<h3 id={titleId} class="title">{title}</h3>
	<p class="year">{year}</p>
	<p class="medium"><span class="label">Medium:</span> {medium.join(', ')}</p>
	<p class="description">{description}</p>

	{#if notes.length > 0}
		<details class="notes">
			<summary>Curator's notes</summary>
			<ul>
				{#each notes as note (note)}
					<li>{note}</li>
				{/each}
			</ul>
		</details>
	{/if}

	{#if links.live || links.source}
		<div class="links">
			{#if links.live}
				<a href={links.live} target="_blank" rel="external noopener noreferrer">
					Live site<span class="sr-only">: {title}</span> <span aria-hidden="true">↗</span>
				</a>
			{/if}
			{#if links.source}
				<a href={links.source} target="_blank" rel="external noopener noreferrer">
					Source<span class="sr-only">: {title} on GitHub</span> <span aria-hidden="true">↗</span>
				</a>
			{/if}
		</div>
	{/if}
</div>

<style>
	.placard {
		max-width: 26rem;
		padding: 1.25rem 1.25rem 1.1rem;
		border: 1px solid var(--line);
		background-color: var(--paper);
		box-shadow: 0 10px 22px -18px rgb(40 26 12 / 0.45);
		color: var(--ink);
	}

	:global(html.dark) .placard {
		background-color: #161412;
	}

	.catalogue,
	.year,
	.label,
	summary {
		font-family: var(--font-mono);
		font-size: 0.625rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--soft);
	}

	.catalogue {
		margin-bottom: 0.9rem;
	}

	.title {
		font-family: var(--font-space);
		font-size: 1.375rem;
		font-weight: 700;
		line-height: 1.1;
		letter-spacing: -0.01em;
		text-transform: uppercase;
	}

	.year {
		margin-top: 0.35rem;
	}

	.medium {
		margin-top: 1rem;
		font-size: 0.8125rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.description {
		margin-top: 0.75rem;
		font-size: 0.875rem;
		line-height: 1.55;
	}

	.notes {
		margin-top: 1rem;
		border-top: 1px solid var(--line);
		padding-top: 0.75rem;
	}

	summary {
		cursor: pointer;
		color: var(--ink);
	}

	.notes ul {
		margin-top: 0.75rem;
		display: grid;
		gap: 0.5rem;
		font-size: 0.8125rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.notes li {
		position: relative;
		padding-left: 1rem;
	}

	.notes li::before {
		content: '–';
		position: absolute;
		left: 0;
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem;
		margin-top: 1.1rem;
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
	}

	.links a {
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-underline-offset: 0.3em;
		transition: color var(--duration-fast) var(--ease-out);
	}

	.links a:hover {
		color: var(--green);
	}
</style>

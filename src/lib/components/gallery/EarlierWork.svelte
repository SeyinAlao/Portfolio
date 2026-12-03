<script lang="ts">
	import type { EarlierProject } from '$lib/data/projects';
	import { catalogueNumber } from '$lib/utils/format';

	interface Props {
		projects: readonly EarlierProject[];
		firstIndex: number;
	}

	let { projects, firstIndex }: Props = $props();
</script>

<div class="earlier">
	<h3 class="heading">Earlier work</h3>

	<ul class="placards">
		{#each projects as project, index (project.url)}
			<li class="placard">
				<p class="meta">Cat. No. {catalogueNumber(firstIndex + index)} · {project.year}</p>
				<a href={project.url} target="_blank" rel="external noopener noreferrer" class="title">
					{project.title}<span aria-hidden="true"> ↗</span>
				</a>
				<p class="summary">{project.summary}</p>
				<p class="medium"><span class="label">Medium:</span> {project.stack.join(', ')}</p>
			</li>
		{/each}
	</ul>
</div>

<style>
	.earlier {
		margin-top: 6rem;
	}

	.heading,
	.meta,
	.label {
		font-family: var(--font-mono);
		font-size: 0.625rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
	}

	.heading {
		margin-bottom: 2rem;
		font-weight: 700;
		color: var(--ink);
	}

	.placards {
		display: grid;
		gap: 1.25rem;
	}

	@media (min-width: 48rem) {
		.placards {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	.placard {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		padding: 1.1rem 1.1rem 1rem;
		border: 1px solid var(--line);
		background-color: var(--paper);
	}

	:global(html.dark) .placard {
		background-color: #161412;
	}

	.meta,
	.label {
		color: var(--soft);
	}

	.title {
		font-family: var(--font-space);
		font-size: 0.9375rem;
		font-weight: 700;
		letter-spacing: -0.01em;
		text-transform: uppercase;
		color: var(--ink);
		transition: color 0.3s ease;
	}

	.title:hover {
		color: var(--green);
	}

	.summary {
		font-size: 0.8125rem;
		line-height: 1.5;
		color: var(--ink);
	}

	.medium {
		margin-top: auto;
		font-size: 0.75rem;
		font-style: italic;
		color: var(--ink-muted);
	}

	.label {
		font-style: normal;
	}
</style>

<script lang="ts">
	import type { PrivateProject } from '$lib/types/content';

	let { projects }: { projects: readonly PrivateProject[] } = $props();
</script>

<ul class="private-work" aria-label="Private work">
	{#each projects as project (project.title)}
		<li class="card">
			<p class="meta">
				<span class="badge">
					<svg viewBox="0 0 16 16" aria-hidden="true">
						<rect x="3.5" y="7" width="9" height="6.5" rx="1.25" />
						<path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
					</svg>
					Private · internal to {project.organisation}
				</span>
				<span>{project.year}</span>
			</p>
			<h3>{project.title}</h3>
			<p class="summary">{project.summary}</p>
			<p class="medium">{project.medium.join(' · ')}</p>
		</li>
	{/each}
</ul>

<style>
	.private-work {
		display: grid;
		gap: 1rem;
		margin-top: 4rem;
	}

	.card {
		display: grid;
		gap: 0.5rem;
		padding: 1.5rem;
		border: 1px dashed var(--line);
		background-color: color-mix(in srgb, var(--surface) 45%, transparent);
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.5rem;
		color: var(--ink-4);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.04em;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
	}

	svg {
		width: 0.8125rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.3;
		stroke-linecap: round;
	}

	h3 {
		color: var(--ink);
		font-size: 1rem;
		font-weight: 500;
	}

	.summary {
		max-width: 44rem;
		color: var(--ink-2);
		font-size: 0.9375rem;
		line-height: 1.6;
	}

	.medium {
		color: var(--ink-4);
		font-size: 0.8125rem;
	}
</style>

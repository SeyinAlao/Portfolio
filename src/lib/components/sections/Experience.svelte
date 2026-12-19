<script lang="ts">
	import { experience } from '$lib/data/experience';
	import { formatPeriod, isoMonth } from '$lib/utils/dates';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';
</script>

<section id="experience" class="section-space" aria-labelledby="experience-heading">
	<div class="page-column">
		<SectionHeader
			id="experience-heading"
			title="Experience"
			note="Teams I've built with, most recent first."
		/>

		<ol>
			{#each experience as role (role.organisation + role.start.year)}
				<li>
					<div class="role">
						<h3 class="who">
							<span class="organisation">{role.organisation}</span>
							<span class="title">{role.title} · {role.location}</span>
						</h3>
						<time datetime={isoMonth(role.start)}>{formatPeriod(role.start, role.end)}</time>
					</div>

					<ul class="highlights">
						{#each role.highlights as highlight (highlight)}
							<li>{highlight}</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	ol {
		border-top: 1px solid var(--line);
	}

	ol > li {
		border-bottom: 1px solid var(--line);
	}

	.role {
		display: grid;
		gap: 0.25rem 1.5rem;
		padding-top: 1.125rem;
		padding-bottom: 0.875rem;
	}

	@media (min-width: 48rem) {
		.role {
			grid-template-columns: minmax(0, 1fr) auto;
			align-items: baseline;
		}
	}

	.who {
		display: grid;
		font-weight: inherit;
		gap: 0.125rem;
	}

	.organisation {
		color: var(--ink);
		font-size: 0.9375rem;
		font-weight: 500;
	}

	.title {
		color: var(--ink-3);
		font-size: 0.875rem;
	}

	time {
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.75rem;
	}

	.highlights {
		display: grid;
		gap: 0.625rem;
		padding-bottom: 1.5rem;
		color: var(--ink-2);
		font-size: 0.9375rem;
		line-height: 1.55;
	}

	.highlights li {
		padding-left: 0.375rem;
		margin-left: 0.875rem;
		list-style: '–';
	}

	.highlights li::marker {
		color: var(--ink-4);
	}
</style>

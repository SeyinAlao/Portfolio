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
			{#each experience as role, index (role.organisation + role.start.year)}
				<li>
					<details name="experience" open={index === 0}>
						<summary>
							<span class="who">
								<span class="organisation">{role.organisation}</span>
								<span class="title">{role.title} · {role.location}</span>
							</span>
							<time datetime={isoMonth(role.start)}>{formatPeriod(role.start, role.end)}</time>
							<span class="icon" aria-hidden="true"></span>
						</summary>

						<ul class="highlights">
							{#each role.highlights as highlight (highlight)}
								<li>{highlight}</li>
							{/each}
						</ul>
					</details>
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

	summary {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		grid-template-areas:
			'who icon'
			'when icon';
		align-items: center;
		gap: 0.25rem 1.5rem;
		padding-block: 1.125rem;
		list-style: none;
		cursor: pointer;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	@media (min-width: 48rem) {
		summary {
			grid-template-columns: minmax(0, 1fr) auto auto;
			grid-template-areas: 'who when icon';
		}
	}

	.who {
		grid-area: who;
		display: grid;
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
		grid-area: when;
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.75rem;
	}

	.icon {
		grid-area: icon;
		position: relative;
		width: 0.75rem;
		aspect-ratio: 1;
		transition: rotate 250ms var(--ease-out);
	}

	.icon::before,
	.icon::after {
		content: '';
		position: absolute;
		inset: calc(50% - 0.5px) 0 auto;
		height: 1px;
		background-color: var(--ink-3);
	}

	.icon::after {
		rotate: 90deg;
	}

	details[open] .icon {
		rotate: 45deg;
	}

	details::details-content {
		block-size: 0;
		overflow-y: clip;
		transition:
			block-size 300ms var(--ease-drawer),
			content-visibility 300ms allow-discrete;
	}

	details[open]::details-content {
		block-size: auto;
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
		padding-left: 1rem;
		text-indent: -1rem;
	}

	.highlights li::before {
		content: '–';
		display: inline-block;
		width: 1rem;
		text-indent: 0;
		color: var(--ink-4);
	}

	@media (hover: hover) and (pointer: fine) {
		summary:hover .icon::before,
		summary:hover .icon::after {
			background-color: var(--ink);
		}
	}
</style>

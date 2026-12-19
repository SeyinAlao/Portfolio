<script lang="ts">
	import { exhibits } from '$lib/data/projects';
	import hotspots from './hotspots.json';

	type Outline = { left: number; top: number; width: number; height: number };

	const outlines: Record<string, Outline> = hotspots;

	const hung = exhibits
		.map((exhibit, index) => ({ exhibit, number: String(index + 1).padStart(2, '0') }))
		.filter(({ exhibit }) => exhibit.slug in outlines);
</script>

<div class="frame-links hero-viewport">
	<ul class="hero-stage">
		{#each hung as { exhibit, number } (exhibit.slug)}
			{@const outline = outlines[exhibit.slug]}
			<li
				style="left: {outline.left}%; top: {outline.top}%; width: {outline.width}%; height: {outline.height}%"
			>
				<a href="#work-{exhibit.slug}" aria-label="{exhibit.title}, see it in Selected work">
					<span class="card" aria-hidden="true">
						<span class="meta">No. {number} · {exhibit.year}</span>
						<span class="title">{exhibit.title}</span>
						<span class="proof">{exhibit.proof}</span>
						<span class="cue">See it in the work ↓</span>
					</span>
				</a>
			</li>
		{/each}
	</ul>
</div>

<style>
	.frame-links {
		z-index: 1;
		display: none;
		pointer-events: none;
	}

	@media (min-width: 64rem) and (hover: hover) and (pointer: fine) {
		.frame-links {
			display: block;
		}
	}

	li {
		position: absolute;
		pointer-events: auto;
	}

	a {
		position: absolute;
		inset: -0.5rem;
		border-radius: 0.25rem;
		cursor: pointer;
		transition: box-shadow 400ms var(--ease-out);
	}

	a::before {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		background: radial-gradient(closest-side, rgb(255 236 204 / 0.4), transparent);
		mix-blend-mode: screen;
		opacity: 0;
		transition: opacity 400ms var(--ease-out);
	}

	a:hover::before,
	a:focus-visible::before {
		opacity: 1;
	}

	a:focus-visible {
		outline-color: #f6f2ea;
	}

	.card {
		position: absolute;
		bottom: calc(100% + 0.75rem);
		left: 50%;
		display: grid;
		gap: 0.25rem;
		width: max-content;
		max-width: 15rem;
		padding: 0.75rem 0.875rem;
		border-radius: 0.5rem;
		background-color: color-mix(in srgb, #fbf8f2 92%, transparent);
		backdrop-filter: blur(10px);
		box-shadow:
			0 1px 2px rgb(20 14 8 / 0.12),
			0 18px 36px -18px rgb(20 14 8 / 0.5);
		color: #1a1a1a;
		text-align: left;
		opacity: 0;
		translate: -50% -0.375rem;
		transition:
			opacity 200ms var(--ease-out),
			translate 300ms var(--ease-out);
		pointer-events: none;
	}

	a:hover .card,
	a:focus-visible .card {
		opacity: 1;
		translate: -50% 0;
	}

	.meta,
	.cue {
		color: #6b665e;
		font-family: var(--font-mono);
		font-size: 0.625rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.title {
		font-size: 0.9375rem;
		font-weight: 500;
	}

	.proof {
		color: #5e5a53;
		font-size: 0.8125rem;
	}

	.cue {
		margin-top: 0.25rem;
	}
</style>

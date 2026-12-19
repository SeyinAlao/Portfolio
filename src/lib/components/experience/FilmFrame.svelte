<script lang="ts">
	import type { Role } from '$lib/data/experience';
	import { formatPeriod, formatTimecode, isoMonth } from '$lib/utils/dates';

	let { role, frame }: { role: Role; frame: string } = $props();

	const current = $derived(role.end === undefined);
</script>

<li class="strip" class:current data-strip>
	<p class="edge" aria-hidden="true">▸ {frame}A · AO 400</p>

	<article class="exposure" data-exposure>
		<p class="period">
			<span class="timecode" aria-hidden="true">
				{#if current}<span class="rec"></span>{/if}
				TC {formatTimecode(role.start)} → {formatTimecode(role.end)}
			</span>
			<span class="sr-only">
				<time datetime={isoMonth(role.start)}>{formatPeriod(role.start, role.end)}</time>
			</span>
		</p>

		<h3 class="title">{role.title}</h3>
		<p class="organisation">{role.organisation} · {role.location}</p>

		<ul class="highlights">
			{#each role.highlights as highlight (highlight)}
				<li>{highlight}</li>
			{/each}
		</ul>
	</article>
</li>

<style>
	.strip {
		--sprocket-size: 0.5rem;

		position: relative;
		display: grid;
		grid-template-columns: 2rem minmax(0, 1fr);
		gap: 0.75rem;
		padding: 1.75rem 1rem 1.75rem 0.5rem;
		background-color: var(--film-strip);
	}

	.strip::before,
	.strip::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		height: var(--sprocket-size);
		background-image: repeating-linear-gradient(
			90deg,
			transparent 0 0.85rem,
			var(--bg) 0.85rem 1.6rem
		);
	}

	.strip::before {
		top: 0.6rem;
	}

	.strip::after {
		bottom: 0.6rem;
	}

	.edge {
		writing-mode: vertical-rl;
		rotate: 180deg;
		align-self: center;
		font-family: var(--font-mono);
		font-size: 0.5625rem;
		letter-spacing: 0.3em;
		text-transform: uppercase;
		color: var(--brass);
	}

	.exposure {
		position: relative;
		padding: clamp(1.25rem, 3vw, 2rem);
		background-color: #f6f1e6;
		color: #1a1a1a;
	}

	.current .exposure::after {
		content: '';
		position: absolute;
		inset: -0.45rem;
		border: 2px solid var(--pencil);
		border-radius: 1.2rem 0.8rem 1.4rem 0.9rem / 0.9rem 1.3rem 0.8rem 1.1rem;
		rotate: -0.5deg;
		pointer-events: none;
	}

	.timecode {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.625rem;
		letter-spacing: 0.18em;
		color: #765622;
	}

	.rec {
		width: 0.45rem;
		aspect-ratio: 1;
		border-radius: 50%;
		background-color: var(--pencil);
	}

	.title {
		margin-top: 0.9rem;
		font-family: var(--font-sans);
		font-size: clamp(1.125rem, 2.4vw, 1.5rem);
		font-weight: 700;
		line-height: 1.15;
		letter-spacing: 0.02em;
		text-transform: uppercase;
	}

	.organisation {
		margin-top: 0.4rem;
		font-size: 0.875rem;
		font-style: italic;
		color: #2e4b3c;
	}

	.highlights {
		display: grid;
		gap: 0.5rem;
		max-width: 40rem;
		margin-top: 1rem;
		font-size: 0.875rem;
		line-height: 1.6;
		color: #4f4a43;
	}

	.highlights li {
		position: relative;
		padding-left: 1rem;
	}

	.highlights li::before {
		content: '–';
		position: absolute;
		left: 0;
	}

	@media (min-width: 48rem) {
		.strip {
			grid-template-columns: 2.5rem minmax(0, 1fr);
			padding-inline: 0.75rem 1.5rem;
		}
	}
</style>

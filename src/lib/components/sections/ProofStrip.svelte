<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { reveal } from '$lib/motion/reveal';
</script>

<section class="proof page-column" aria-labelledby="proof-heading" data-reveal {@attach reveal}>
	<h2 id="proof-heading">Worked with</h2>
	<ul>
		{#each profile.workedWith as name (name)}
			<li>{name}</li>
		{/each}
	</ul>
</section>

<style>
	.proof {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-top: 5rem;
		padding-block: 1.5rem;
		border-block: 1px solid var(--line);
	}

	h2 {
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		font-weight: 400;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	ul {
		display: flex;
		gap: 2rem;
		overflow-x: auto;
		scrollbar-width: none;
		mask-image: linear-gradient(to right, #000 85%, transparent);
	}

	li {
		flex: none;
		color: var(--ink-2);
		font-size: 0.9375rem;
		font-weight: 500;
		letter-spacing: -0.01em;
	}

	@media (min-width: 48rem) {
		.proof {
			margin-top: 7rem;
		}

		ul {
			flex-wrap: wrap;
			gap: 0.75rem 2.5rem;
			mask-image: none;
		}
	}
</style>

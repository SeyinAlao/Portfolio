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
		padding-block: 3rem;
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
		flex-wrap: wrap;
		gap: 0.625rem 1.75rem;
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
			padding-block: 4rem;
		}

		ul {
			gap: 0.75rem 2.5rem;
		}
	}
</style>

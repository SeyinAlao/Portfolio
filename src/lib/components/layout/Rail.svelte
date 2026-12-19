<script lang="ts">
	import { resolve } from '$app/paths';
	import { profile } from '$lib/data/profile';
	import { activeSection } from '$lib/navigation/active-section.svelte';
	import { sectionLinks } from '$lib/navigation/sections';
	import Availability from './Availability.svelte';
	import CvLink from './CvLink.svelte';
	import Monogram from './Monogram.svelte';
	import SocialLinks from './SocialLinks.svelte';
	import SoundToggle from './SoundToggle.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
</script>

<header class="rail">
	<div class="masthead">
		<Monogram />
		<div class="switches">
			<SoundToggle />
			<ThemeToggle />
		</div>
	</div>

	<nav aria-label="Main">
		<ul>
			{#each sectionLinks as link (link.id)}
				<li>
					<a href="{resolve('/')}#{link.id}" aria-current={activeSection.ariaCurrent(link.id)}>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="desk">
		<a class="email" href="mailto:{profile.email}">{profile.email}</a>
		<div class="links">
			<SocialLinks />
			<CvLink />
		</div>
		<Availability />
	</div>
</header>

<style>
	.rail {
		display: none;
	}

	@media (min-width: 64rem) {
		.rail {
			position: fixed;
			inset: 0 auto 0 0;
			z-index: 100;
			display: flex;
			flex-direction: column;
			gap: 5rem;
			width: var(--rail-width);
			padding: 2.5rem 1.75rem 2.25rem 2.5rem;
		}
	}

	.masthead {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.switches {
		display: flex;
		gap: 0.375rem;
	}

	nav ul {
		display: grid;
		grid-auto-rows: 2rem;
	}

	nav a {
		display: flex;
		align-items: center;
		height: 100%;
		color: var(--ink-3);
		font-size: 0.9375rem;
		transition: color 200ms ease;
	}

	nav a[aria-current] {
		color: var(--ink);
	}

	.desk {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-top: auto;
	}

	.email {
		color: var(--ink-2);
		font-size: 0.8125rem;
		transition: color 200ms ease;
	}

	.links {
		display: flex;
		align-items: center;
		gap: 1.25rem;
	}

	@media (hover: hover) and (pointer: fine) {
		nav a:hover {
			color: var(--ink);
		}

		.email:hover {
			color: var(--green);
		}
	}
</style>

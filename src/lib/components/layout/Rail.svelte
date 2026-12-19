<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { activeSection } from '$lib/navigation/active-section.svelte';
	import { sectionLinks } from '$lib/navigation/sections';
	import GalleryHours from './GalleryHours.svelte';
	import Monogram from './Monogram.svelte';
	import SoundToggle from './SoundToggle.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
</script>

<header class="rail">
	<Monogram />

	<nav aria-label="Main">
		<ul>
			{#each sectionLinks as link (link.id)}
				<li>
					<a href="#{link.id}" aria-current={activeSection.ariaCurrent(link.id)}>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="desk">
		<div>
			<p class="label">Say hello</p>
			<a class="email" href="mailto:{profile.email}">{profile.email}</a>
		</div>
		<ul class="socials">
			{#each profile.socials as social (social.label)}
				<li>
					<a href={social.href} target="_blank" rel="external noopener noreferrer">
						{social.label}<span aria-hidden="true"> ↗</span>
					</a>
				</li>
			{/each}
		</ul>
		<GalleryHours />
		<div class="switches">
			<ThemeToggle />
			<SoundToggle />
		</div>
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
			gap: 4rem;
			width: var(--rail-width);
			padding: 2.5rem 2rem 2rem 2.5rem;
		}
	}

	ul {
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
		gap: 1.5rem;
		margin-top: auto;
	}

	.switches {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.75rem;
	}

	.label {
		margin-bottom: 0.25rem;
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.email,
	.socials a {
		color: var(--ink);
		font-size: 0.875rem;
		transition: color 200ms ease;
	}

	.socials {
		grid-auto-rows: auto;
		gap: 0.25rem;
	}

	.socials a {
		color: var(--ink-2);
	}

	@media (hover: hover) and (pointer: fine) {
		nav a:hover,
		.socials a:hover {
			color: var(--ink);
		}

		.email:hover {
			color: var(--green);
		}
	}
</style>

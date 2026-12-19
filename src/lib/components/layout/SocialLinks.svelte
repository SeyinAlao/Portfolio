<script lang="ts">
	import { profile } from '$lib/data/profile';
	import SocialIcon from './SocialIcon.svelte';
</script>

<ul class="socials">
	{#each profile.socials as social (social.network)}
		<li>
			<a
				href={social.href}
				target="_blank"
				rel="external noopener noreferrer"
				aria-label="{social.label} (opens in a new tab)"
			>
				<SocialIcon network={social.network} />
			</a>
		</li>
	{/each}
</ul>

<style>
	.socials {
		display: flex;
		gap: 1rem;
	}

	a {
		display: block;
		color: var(--ink-3);
		transition: color 200ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		a:hover {
			color: var(--ink);
		}
	}
</style>

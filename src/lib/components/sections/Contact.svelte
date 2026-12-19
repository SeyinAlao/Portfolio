<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { reveal } from '$lib/motion/reveal';
	import ContactSheet from '$lib/components/contact/ContactSheet.svelte';
	import CopyEmail from '$lib/components/contact/CopyEmail.svelte';

	let sheet: ContactSheet;
</script>

<section id="contact" class="section-space" aria-labelledby="contact-heading">
	<div class="contact page-column" data-reveal {@attach reveal}>
		<h2 id="contact-heading">Got an internship, a contract or a brand that needs a site?</h2>
		<p class="status">{profile.status}</p>

		<CopyEmail />

		<div class="actions">
			<button type="button" class="write" onclick={() => sheet.open()}>Write to me here</button>
			<ul>
				{#each profile.socials as social (social.label)}
					<li>
						<a href={social.href} target="_blank" rel="external noopener noreferrer">
							{social.label}<span aria-hidden="true"> ↗</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<ContactSheet bind:this={sheet} />

<style>
	section {
		min-height: calc(100lvh - var(--header-height));
	}

	.contact {
		display: grid;
		gap: 1.5rem;
		padding-bottom: 4rem;
	}

	h2 {
		max-width: 30rem;
		color: var(--ink);
		font-size: 1.75rem;
		font-weight: 500;
		line-height: 1.2;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}

	@media (min-width: 48rem) {
		h2 {
			font-size: 2.25rem;
		}
	}

	.status {
		color: var(--ink-3);
		font-size: 0.9375rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem 1.5rem;
		margin-top: 0.5rem;
	}

	.write {
		padding: 0.75rem 1.25rem;
		border-radius: 999px;
		background-color: var(--ink);
		color: var(--bg);
		font-size: 0.875rem;
		font-weight: 500;
		transition:
			opacity 200ms ease,
			scale 100ms var(--ease-out);
	}

	.write:active {
		scale: 0.97;
	}

	ul {
		display: flex;
		gap: 1.25rem;
		font-size: 0.875rem;
	}

	ul a {
		color: var(--ink-2);
		transition: color 200ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.write:hover {
			opacity: 0.85;
		}

		ul a:hover {
			color: var(--ink);
		}
	}
</style>

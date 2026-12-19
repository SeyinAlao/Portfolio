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

	let sheet: HTMLDialogElement;
	let open = $state(false);

	function toggleMenu() {
		if (sheet.open) sheet.close();
		else sheet.showModal();
		open = sheet.open;
	}

	function closeOnBackdrop(event: MouseEvent) {
		if (event.target === sheet) sheet.close();
	}
</script>

{#snippet lines()}
	<svg viewBox="0 0 20 20" aria-hidden="true">
		<path class="line top" d="M3.5 10h13" />
		<path class="line bottom" d="M3.5 10h13" />
	</svg>
{/snippet}

<header class="top-bar">
	<Monogram />
	<button
		type="button"
		class="menu-button"
		aria-label="Open menu"
		aria-expanded={open}
		aria-controls="site-menu"
		onclick={toggleMenu}
	>
		{@render lines()}
	</button>
</header>

<dialog
	bind:this={sheet}
	id="site-menu"
	aria-label="Menu"
	onclose={() => (open = false)}
	onclick={closeOnBackdrop}
>
	<div class="sheet">
		<div class="sheet-header">
			<Monogram />
			<button
				type="button"
				class="menu-button close"
				aria-label="Close menu"
				onclick={() => sheet.close()}
			>
				{@render lines()}
			</button>
		</div>

		<nav aria-label="Main">
			<ul>
				{#each sectionLinks as link, index (link.id)}
					<li style="--index: {index}">
						<a
							href="{resolve('/')}#{link.id}"
							aria-current={activeSection.ariaCurrent(link.id)}
							onclick={() => sheet.close()}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="sheet-footer">
			<a class="email" href="mailto:{profile.email}">{profile.email}</a>
			<div class="links">
				<SocialLinks />
				<CvLink />
			</div>
			<Availability />
			<div class="switches">
				<SoundToggle />
				<ThemeToggle />
			</div>
		</div>
	</div>
</dialog>

<style>
	.top-bar {
		position: fixed;
		inset: 0 0 auto;
		z-index: 100;
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: var(--header-height);
		padding-inline: 1.5rem;
		background-color: color-mix(in srgb, var(--bg) 62%, transparent);
		backdrop-filter: blur(20px) saturate(1.6);
		box-shadow: 0 1px 0 color-mix(in srgb, var(--line) 70%, transparent);
	}

	@media (min-width: 64rem) {
		.top-bar,
		dialog {
			display: none;
		}
	}

	.menu-button {
		display: grid;
		place-items: center;
		width: 2.75rem;
		aspect-ratio: 1;
		margin-right: -0.75rem;
		color: var(--ink);
		transition: scale 100ms var(--ease-out);
	}

	.menu-button:active {
		scale: 0.94;
	}

	svg {
		width: 1.25rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
		stroke-linecap: round;
	}

	.line {
		transform-box: view-box;
		transform-origin: 10px 10px;
		transition:
			translate 300ms var(--ease-drawer),
			rotate 300ms var(--ease-drawer);
	}

	.top {
		translate: 0 -2.75px;
	}

	.bottom {
		translate: 0 2.75px;
	}

	.close .line {
		translate: 0 0;
	}

	.close .top {
		rotate: 45deg;
	}

	.close .bottom {
		rotate: -45deg;
	}

	@starting-style {
		dialog[open] .close .top {
			translate: 0 -2.75px;
			rotate: 0deg;
		}

		dialog[open] .close .bottom {
			translate: 0 2.75px;
			rotate: 0deg;
		}
	}

	dialog {
		inset: 0 0 auto;
		width: 100%;
		max-width: none;
		max-height: 100dvh;
		margin: 0;
		padding: 0;
		border: 0;
		background-color: color-mix(in srgb, var(--bg) 72%, transparent);
		backdrop-filter: blur(24px) saturate(1.6);
		box-shadow: 0 1px 0 color-mix(in srgb, var(--line) 70%, transparent);
		color: var(--ink);
		translate: 0 -100%;
		transition:
			translate 300ms var(--ease-drawer),
			overlay 300ms allow-discrete,
			display 300ms allow-discrete;
	}

	dialog[open] {
		translate: 0 0;
	}

	@starting-style {
		dialog[open] {
			translate: 0 -100%;
		}
	}

	dialog::backdrop {
		background-color: rgb(0 0 0 / 0);
		transition:
			background-color 300ms ease,
			overlay 300ms allow-discrete,
			display 300ms allow-discrete;
	}

	dialog[open]::backdrop {
		background-color: rgb(0 0 0 / 0.25);
	}

	@starting-style {
		dialog[open]::backdrop {
			background-color: rgb(0 0 0 / 0);
		}
	}

	.sheet {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
		padding: 0 1.5rem 2rem;
	}

	.sheet-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: var(--header-height);
	}

	nav a {
		display: block;
		padding-block: 0.5rem;
		color: var(--ink-3);
		font-size: 1.75rem;
		font-weight: 500;
		letter-spacing: -0.02em;
	}

	nav a[aria-current] {
		color: var(--ink);
	}

	nav li {
		transition:
			opacity 300ms var(--ease-out),
			translate 300ms var(--ease-out);
		transition-delay: calc(var(--index) * 40ms + 60ms);
	}

	@starting-style {
		dialog[open] nav li {
			opacity: 0;
			translate: 0 -0.5rem;
		}
	}

	.sheet-footer {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
	}

	.links {
		display: flex;
		align-items: center;
		gap: 1.25rem;
	}

	.switches {
		display: flex;
		gap: 0.5rem;
	}

	.email {
		font-size: 0.9375rem;
	}
</style>

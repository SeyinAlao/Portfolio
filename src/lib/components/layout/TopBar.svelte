<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { activeSection } from '$lib/navigation/active-section.svelte';
	import { sectionLinks } from '$lib/navigation/sections';
	import GalleryHours from './GalleryHours.svelte';
	import Monogram from './Monogram.svelte';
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

<header class="top-bar">
	<Monogram />
	<button
		type="button"
		class="menu-button"
		aria-expanded={open}
		aria-controls="site-menu"
		onclick={toggleMenu}
	>
		Menu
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
			<button type="button" class="menu-button" onclick={() => sheet.close()}>Close</button>
		</div>

		<nav aria-label="Main">
			<ul>
				{#each sectionLinks as link, index (link.id)}
					<li style="--index: {index}">
						<a
							href="#{link.id}"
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
			<GalleryHours />
			<div class="switches">
				<ThemeToggle />
				<SoundToggle />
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
		background-color: color-mix(in srgb, var(--bg) 88%, transparent);
		backdrop-filter: blur(12px);
	}

	@media (min-width: 64rem) {
		.top-bar,
		dialog {
			display: none;
		}
	}

	.menu-button {
		padding: 0.5rem 0;
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		transition: scale 100ms var(--ease-out);
	}

	.menu-button:active {
		scale: 0.97;
	}

	dialog {
		inset: 0 0 auto;
		width: 100%;
		max-width: none;
		max-height: 100dvh;
		margin: 0;
		padding: 0;
		border: 0;
		background-color: var(--bg);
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
		background-color: rgb(0 0 0 / 0.4);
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

	.switches {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1.5rem;
	}

	.email {
		font-size: 0.9375rem;
	}
</style>

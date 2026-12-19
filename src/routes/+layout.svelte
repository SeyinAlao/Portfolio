<script lang="ts">
	import '../app.css';
	import geist from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url';
	import jetBrainsMono400 from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2?url';
	import Grain from '$lib/components/layout/Grain.svelte';
	import PageMenu from '$lib/components/layout/PageMenu.svelte';
	import Rail from '$lib/components/layout/Rail.svelte';
	import TopBar from '$lib/components/layout/TopBar.svelte';
	import { favicon } from '$lib/favicon/favicon.svelte';
	import { activeSection } from '$lib/navigation/active-section.svelte';
	import { sectionLinks } from '$lib/navigation/sections';
	import { sound } from '$lib/sound/sound.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const preloadedFonts = [geist, jetBrainsMono400];
	const trackSections = activeSection.track(sectionLinks.map((link) => link.id));
</script>

<svelte:head>
	<link rel="icon" href="/favicon.ico" sizes="32x32" />
	<link rel="icon" href={favicon.href} type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<link rel="manifest" href="/site.webmanifest" />
	{#each preloadedFonts as href (href)}
		<link rel="preload" {href} as="font" type="font/woff2" crossorigin="anonymous" />
	{/each}
	<meta name="theme-color" content="#f4f0e9" media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content="#12110f" media="(prefers-color-scheme: dark)" />
</svelte:head>

<svelte:document onclick={sound.handleClick} />

<a class="skip-link" href="#main">Skip to content</a>

<Grain />
<Rail />
<TopBar />
<PageMenu />

<main id="main" tabindex="-1" {@attach trackSections} {@attach favicon.attach}>
	{@render children()}
</main>

<style>
	.skip-link {
		position: fixed;
		top: 0.75rem;
		left: 0.75rem;
		z-index: 200;
		padding: 0.625rem 1rem;
		border-radius: 999px;
		background-color: var(--ink);
		color: var(--bg);
		font-size: 0.875rem;
		font-weight: 500;
		translate: 0 calc(-100% - 1rem);
		transition: translate var(--duration-fast) var(--ease-out);
	}

	.skip-link:focus {
		translate: 0 0;
	}

	main {
		position: relative;
		min-height: 100dvh;
		overflow-x: clip;
	}

	main:focus {
		outline: none;
	}

	@media (min-width: 64rem) {
		main {
			margin-left: var(--rail-width);
		}
	}
</style>

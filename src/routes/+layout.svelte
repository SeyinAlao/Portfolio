<script lang="ts">
	import '../app.css';
	import geist from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url';
	import jetBrainsMono400 from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2?url';
	import favicon from '$lib/assets/favicon.svg';
	import Grain from '$lib/components/layout/Grain.svelte';
	import NowPlaying from '$lib/components/layout/NowPlaying.svelte';
	import PageMenu from '$lib/components/layout/PageMenu.svelte';
	import Rail from '$lib/components/layout/Rail.svelte';
	import TopBar from '$lib/components/layout/TopBar.svelte';
	import { activeSection } from '$lib/navigation/active-section.svelte';
	import { sectionLinks } from '$lib/navigation/sections';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	const preloadedFonts = [geist, jetBrainsMono400];
	const trackSections = activeSection.track(sectionLinks.map((link) => link.id));
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	{#each preloadedFonts as href (href)}
		<link rel="preload" {href} as="font" type="font/woff2" crossorigin="anonymous" />
	{/each}
	<meta name="theme-color" content="#f4f0e9" media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content="#12110f" media="(prefers-color-scheme: dark)" />
</svelte:head>

<Grain />
<Rail />
<TopBar />
<PageMenu />

<main {@attach trackSections}>
	{@render children()}
</main>

{#if data.ambientTrack}
	<NowPlaying source={data.ambientTrack} />
{/if}

<style>
	main {
		position: relative;
		min-height: 100dvh;
		overflow-x: clip;
	}

	@media (min-width: 64rem) {
		main {
			margin-left: var(--rail-width);
		}
	}
</style>

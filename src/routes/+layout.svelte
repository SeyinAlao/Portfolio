<script lang="ts">
	import '../app.css';
	import jetBrainsMono400 from '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2?url';
	import openSans400 from '@fontsource/open-sans/files/open-sans-latin-400-normal.woff2?url';
	import spaceMono400Italic from '@fontsource/space-mono/files/space-mono-latin-400-italic.woff2?url';
	import spaceMono700 from '@fontsource/space-mono/files/space-mono-latin-700-normal.woff2?url';
	import favicon from '$lib/assets/favicon.svg';
	import Grain from '$lib/components/layout/Grain.svelte';
	import Intro from '$lib/components/layout/Intro.svelte';
	import Nav from '$lib/components/layout/Nav.svelte';
	import NowPlaying from '$lib/components/layout/NowPlaying.svelte';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	const preloadedFonts = [spaceMono700, spaceMono400Italic, jetBrainsMono400, openSans400];
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	{#each preloadedFonts as href (href)}
		<link rel="preload" {href} as="font" type="font/woff2" crossorigin="anonymous" />
	{/each}
	<meta name="theme-color" content="#f5f1e9" />
</svelte:head>

<div class="app">
	<Grain />
	<Nav />

	<main>
		{@render children()}
	</main>

	{#if data.ambientTrack}
		<NowPlaying source={data.ambientTrack} />
	{/if}
	<Intro />
</div>

<style>
	:global(html) {
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100dvh;
		background-color: var(--bg);
	}
	main {
		flex: 1;
	}
</style>

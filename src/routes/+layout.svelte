<script lang="ts">
	import '../app.css';
	import type { Snippet } from 'svelte';
	import favicon from '$lib/assets/favicon.svg';
	import Grain from '$lib/components/layout/Grain.svelte';
	import Nav from '$lib/components/layout/Nav.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<meta name="theme-color" content="#f5f1e9" />
</svelte:head>

<div class="app">
	<Grain />
	<Nav />

	<main>
		{@render children()}
	</main>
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

<script lang="ts">
	import type { Component } from 'svelte';
	import type { Study } from '$lib/types/content';

	let { study, demo: Demo }: { study: Study; demo?: Component } = $props();
</script>

<article class="study" aria-labelledby="study-{study.id}">
	<div class="stage">
		{#if Demo}<Demo />{/if}
	</div>
	<h3 id="study-{study.id}">{study.title}</h3>
	<p>{study.note}</p>
</article>

<style>
	.study {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 0.375rem;
	}

	.stage {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		align-content: center;
		min-height: 11rem;
		margin-bottom: 0.5rem;
		padding: 1.5rem;
		border-radius: 0.75rem;
		background-color: var(--surface);
	}

	h3 {
		color: var(--ink);
		font-size: 0.9375rem;
		font-weight: 500;
	}

	p {
		color: var(--ink-3);
		font-size: 0.875rem;
		line-height: 1.5;
	}
</style>

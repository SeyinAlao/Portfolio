<script lang="ts">
	import { theme } from '$lib/theme/theme.svelte';

	let { class: className = '' }: { class?: string } = $props();
</script>

<button
	type="button"
	aria-pressed={theme.current === 'dark'}
	onclick={(event) => theme.toggle(event.currentTarget)}
	{@attach () => theme.sync()}
	class="theme-toggle {className}"
>
	<svg viewBox="0 0 16 16" aria-hidden="true">
		<circle cx="8" cy="8" r="6.25" />
		<path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" />
	</svg>
	<span>Dark theme</span>
</button>

<style>
	.theme-toggle {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		transition:
			color 200ms ease,
			scale 100ms var(--ease-out);
	}

	.theme-toggle:active {
		scale: 0.97;
	}

	svg {
		width: 0.875rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.25;
	}

	path {
		fill: currentColor;
		stroke: none;
		transform-origin: center;
		transition: rotate 300ms var(--ease-out);
	}

	[aria-pressed='true'] path {
		rotate: 180deg;
	}

	@media (hover: hover) and (pointer: fine) {
		.theme-toggle:hover {
			color: var(--ink);
		}
	}
</style>

<script lang="ts">
	import { theme } from '$lib/theme/theme.svelte';
	import IconSwitch from './IconSwitch.svelte';

	const rays = Array.from({ length: 8 }, (_, index) => index * 45);
</script>

<IconSwitch
	label="Dark theme"
	pressed={theme.current === 'dark'}
	onclick={(event) => theme.toggle(event.currentTarget)}
	{@attach () => theme.sync()}
>
	<svg class="moon" viewBox="0 0 16 16" aria-hidden="true">
		<path d="M13.25 9.9A5.75 5.75 0 0 1 6.1 2.75a5.75 5.75 0 1 0 7.15 7.15z" />
	</svg>
	<svg class="sun" viewBox="0 0 16 16" aria-hidden="true">
		<circle cx="8" cy="8" r="2.75" />
		{#each rays as angle (angle)}
			<path d="M8 1.25v1.5" transform="rotate({angle} 8 8)" />
		{/each}
	</svg>
</IconSwitch>

<style>
	svg {
		transition:
			opacity 200ms ease,
			scale 300ms var(--ease-out),
			rotate 300ms var(--ease-out);
	}

	.moon {
		fill: currentColor;
	}

	.sun {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.4;
		stroke-linecap: round;
		opacity: 0;
		scale: 0.6;
		rotate: -45deg;
	}

	:global([aria-pressed='true']) > .moon {
		opacity: 0;
		scale: 0.6;
		rotate: 45deg;
	}

	:global([aria-pressed='true']) > .sun {
		opacity: 1;
		scale: 1;
		rotate: 0deg;
	}
</style>

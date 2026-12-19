<script lang="ts">
	import { sound } from '$lib/sound/sound.svelte';
	import IconSwitch from './IconSwitch.svelte';
</script>

<IconSwitch
	label="Click sound"
	pressed={sound.enabled}
	onclick={() => sound.toggle()}
	{@attach () => sound.sync()}
>
	<svg viewBox="0 0 16 16" aria-hidden="true">
		<path class="speaker" d="M2 6.25h2.25L7.5 3.5v9L4.25 9.75H2z" />
		<g class="waves">
			<path d="M10 5.75a3.25 3.25 0 0 1 0 4.5" />
			<path d="M12 3.75a6 6 0 0 1 0 8.5" />
		</g>
		<g class="cross">
			<path d="M10.25 6.25l3.5 3.5" />
			<path d="M13.75 6.25l-3.5 3.5" />
		</g>
	</svg>
</IconSwitch>

<style>
	svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.speaker {
		fill: currentColor;
	}

	g {
		transition:
			opacity 200ms ease,
			translate 200ms var(--ease-out);
	}

	.waves {
		opacity: 0;
		translate: -1.5px 0;
	}

	:global([aria-pressed='true']) .waves {
		opacity: 1;
		translate: 0 0;
	}

	:global([aria-pressed='true']) .cross {
		opacity: 0;
	}
</style>

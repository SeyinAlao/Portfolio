<script lang="ts">
	import { sound } from '$lib/sound/sound.svelte';
</script>

<button
	type="button"
	aria-pressed={sound.enabled}
	onclick={() => sound.toggle()}
	{@attach () => sound.sync()}
	class="sound-toggle"
>
	<svg viewBox="0 0 16 16" aria-hidden="true">
		<path class="speaker" d="M2.5 6.25h2.25L8 3.5v9L4.75 9.75H2.5z" />
		<path class="wave" d="M10.5 5.75a3.25 3.25 0 0 1 0 4.5" />
		<path class="wave far" d="M12.5 3.75a6 6 0 0 1 0 8.5" />
	</svg>
	<span>Click sound</span>
</button>

<style>
	.sound-toggle {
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

	.sound-toggle:active {
		scale: 0.97;
	}

	svg {
		width: 0.875rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.25;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.speaker {
		fill: currentColor;
	}

	.wave {
		opacity: 0;
		translate: -1.5px 0;
		transition:
			opacity 200ms ease,
			translate 200ms var(--ease-out);
	}

	[aria-pressed='true'] .wave {
		opacity: 1;
		translate: 0 0;
	}

	[aria-pressed='true'] .far {
		transition-delay: 60ms;
	}

	@media (hover: hover) and (pointer: fine) {
		.sound-toggle:hover {
			color: var(--ink);
		}
	}
</style>

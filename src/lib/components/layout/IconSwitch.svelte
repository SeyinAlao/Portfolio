<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends Omit<HTMLButtonAttributes, 'type' | 'aria-label' | 'aria-pressed'> {
		label: string;
		pressed: boolean;
		children: Snippet;
	}

	let { label, pressed, children, ...rest }: Props = $props();
</script>

<button {...rest} type="button" class="icon-switch" aria-label={label} aria-pressed={pressed}>
	{@render children()}
</button>

<style>
	.icon-switch {
		display: inline-grid;
		place-items: center;
		width: 2rem;
		aspect-ratio: 1;
		border: 1px solid var(--line);
		border-radius: 50%;
		color: var(--ink-2);
		transition:
			color 200ms ease,
			border-color 200ms ease,
			scale 100ms var(--ease-out);
	}

	.icon-switch:active {
		scale: 0.94;
	}

	.icon-switch :global(svg) {
		grid-area: 1 / 1;
		width: 0.875rem;
		overflow: visible;
	}

	@media (hover: hover) and (pointer: fine) {
		.icon-switch:hover {
			border-color: var(--ink-4);
			color: var(--ink);
		}
	}
</style>

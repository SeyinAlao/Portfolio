<script lang="ts">
	import type { Snippet } from 'svelte';
	import { reveal } from '$lib/motion/reveal';
	import { PENCIL_STROKE } from './pencil-stroke';

	let { children, delayMs = 200 }: { children: Snippet; delayMs?: number } = $props();
</script>

<span class="pencil" style="--pencil-delay: {delayMs}ms" {@attach reveal}>
	{@render children()}
	<svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
		<path d={PENCIL_STROKE} pathLength="1" />
	</svg>
</span>

<style>
	.pencil {
		position: relative;
		display: inline-block;
	}

	svg {
		position: absolute;
		left: -4%;
		bottom: -0.32em;
		width: 108%;
		height: 0.36em;
		overflow: visible;
		rotate: -1deg;
		pointer-events: none;
	}

	path {
		fill: none;
		stroke: var(--pencil);
		stroke-width: 2.25;
		stroke-linecap: round;
		stroke-linejoin: round;
		stroke-dasharray: 1;
		vector-effect: non-scaling-stroke;
	}

	:global(html.motion) path {
		stroke-dashoffset: 1;
		transition: stroke-dashoffset 700ms cubic-bezier(0.65, 0, 0.35, 1) var(--pencil-delay);
	}

	:global(html.motion) .pencil:global(.is-revealed) path {
		stroke-dashoffset: 0;
	}
</style>

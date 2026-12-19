<script lang="ts">
	import { PENCIL_STROKE } from '$lib/components/ui/pencil-stroke';

	let take = $state(0);
</script>

<p class="line">
	Hang it in a
	<span class="marked">
		gallery
		{#key take}
			<svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
				<path d={PENCIL_STROKE} pathLength="1" />
			</svg>
		{/key}
	</span>
</p>
<button type="button" class="redraw" onclick={() => take++}>Redraw</button>

<style>
	.line {
		color: var(--ink);
		font-size: 1.375rem;
		font-weight: 500;
		letter-spacing: -0.01em;
	}

	.marked {
		position: relative;
		display: inline-block;
	}

	svg {
		position: absolute;
		left: -4%;
		bottom: -0.45em;
		width: 108%;
		height: 0.6em;
		overflow: visible;
		rotate: -1deg;
	}

	path {
		fill: none;
		stroke: var(--pencil);
		stroke-width: 2.2;
		stroke-linecap: round;
		vector-effect: non-scaling-stroke;
		stroke-dasharray: 1;
		animation: draw 700ms var(--ease-out) both;
	}

	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
		to {
			stroke-dashoffset: 0;
		}
	}

	.redraw {
		margin-top: 1rem;
		padding: 0.375rem 0.75rem;
		border-radius: 999px;
		box-shadow: inset 0 0 0 1px var(--line);
		color: var(--ink-2);
		font-size: 0.8125rem;
		transition: scale 100ms var(--ease-out);
	}

	.redraw:active {
		scale: 0.97;
	}
</style>

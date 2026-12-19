<script lang="ts">
	import { prefersReducedMotion } from 'svelte/motion';

	const PLAIN = 'see you at 3';
	const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789+/=';
	const DURATION_MS = 700;

	let encrypted = $state(false);
	let shown = $state(PLAIN);
	let frame = 0;

	const cipherFor = (text: string) =>
		text.replace(/\S/g, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);

	function toggle() {
		encrypted = !encrypted;
		const target = encrypted ? cipherFor(PLAIN) : PLAIN;
		cancelAnimationFrame(frame);
		if (prefersReducedMotion.current) {
			shown = target;
			return;
		}
		const start = performance.now();
		const step = (now: number) => {
			const progress = Math.min((now - start) / DURATION_MS, 1);
			const settled = Math.floor(progress * target.length);
			shown = target.slice(0, settled) + cipherFor(target.slice(settled));
			if (progress < 1) frame = requestAnimationFrame(step);
		};
		frame = requestAnimationFrame(step);
	}
</script>

<p class="message" aria-live="polite">{shown}</p>
<button type="button" class="toggle" aria-pressed={encrypted} onclick={toggle}>
	{encrypted ? 'Decrypt' : 'Encrypt'}
</button>

<style>
	.message {
		min-height: 1.75rem;
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 1.125rem;
		white-space: pre;
	}

	.toggle {
		margin-top: 0.75rem;
		padding: 0.375rem 0.75rem;
		border-radius: 999px;
		box-shadow: inset 0 0 0 1px var(--line);
		color: var(--ink-2);
		font-size: 0.8125rem;
		transition:
			color 200ms ease,
			scale 100ms var(--ease-out);
	}

	.toggle:active {
		scale: 0.97;
	}

	@media (hover: hover) and (pointer: fine) {
		.toggle:hover {
			color: var(--ink);
		}
	}
</style>

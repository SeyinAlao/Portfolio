<script lang="ts">
	import { sound } from '$lib/sound/sound.svelte';

	let { source }: { source: string } = $props();
</script>

<button
	{@attach (toggle) => sound.connect(source, toggle)}
	type="button"
	class="chip"
	class:playing={sound.enabled}
	aria-pressed={sound.enabled}
	onclick={() => sound.toggle()}
>
	<span class="cassette" aria-hidden="true">
		<span class="reel"></span>
		<span class="reel"></span>
	</span>
	<span class="label" aria-hidden="true">
		<span class="eyebrow">{sound.enabled ? 'Now playing' : 'Sound off'}</span>
		<span class="track">Side A · Ambient</span>
	</span>
	<span class="sr-only">Background music</span>
</button>

<style>
	.chip {
		position: fixed;
		bottom: 1.25rem;
		left: 1.25rem;
		z-index: 90;
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.55rem 0.9rem 0.55rem 0.6rem;
		border: 1px solid var(--line);
		background-color: color-mix(in srgb, var(--paper) 92%, transparent);
		color: var(--ink);
		font-family: var(--font-mono);
		text-align: left;
		cursor: pointer;
		box-shadow: 0 8px 20px -14px rgb(40 30 20 / 0.5);
		transition:
			border-color var(--duration-fast) var(--ease-out),
			transform var(--duration-press) var(--ease-out);
	}

	.chip:active {
		transform: scale(0.97);
	}

	:global(html.dark) .chip {
		background-color: color-mix(in srgb, var(--bg) 92%, transparent);
	}

	.chip:hover {
		border-color: var(--ink);
	}

	.cassette {
		display: flex;
		align-items: center;
		justify-content: space-around;
		width: 2.4rem;
		height: 1.5rem;
		border: 1.5px solid currentColor;
		border-radius: 3px;
	}

	.reel {
		width: 0.55rem;
		aspect-ratio: 1;
		border: 1.5px dashed currentColor;
		border-radius: 50%;
	}

	.playing .reel {
		border-color: var(--accent);
		animation: spin 2.4s linear infinite;
	}

	.label {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		line-height: 1;
	}

	.eyebrow {
		font-size: 0.5625rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--ink-3);
	}

	.track {
		font-size: 0.6875rem;
		letter-spacing: 0.08em;
	}

	@keyframes spin {
		to {
			transform: rotate(1turn);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.playing .reel {
			animation: none;
		}
	}
</style>

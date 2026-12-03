<script lang="ts">
	import { onMount } from 'svelte';
	import { profile } from '$lib/data/profile';
	import { isIntroPlaying, isIntroSkipped, revealIntro, skipIntro } from '$lib/intro/intro';
	import { INTRO, seconds } from '$lib/motion/tokens';

	const name = `${profile.name.first} ${profile.name.last}`;
	const digits = (count: number) =>
		Array.from({ length: count }, (_, value) => String(value).padStart(2, '0'));
	const reels = [
		{ name: 'seconds', values: digits(INTRO.secondsOnReel), period: INTRO.secondsOnReel },
		{ name: 'frames', values: digits(INTRO.framesPerSecond), period: 1 }
	];
	const timing = [
		`--type-start: ${seconds(INTRO.typeStart)}`,
		`--type-step: ${seconds(INTRO.typeStep)}`,
		`--characters: ${name.length}`,
		`--shutter-at: ${seconds(INTRO.shutterAt)}`,
		`--shutter-duration: ${seconds(INTRO.shutterDuration)}`,
		`--skip-duration: ${seconds(INTRO.skipDuration)}`
	].join('; ');

	let visible = $state(true);
	let shutter = $state<HTMLDivElement>();

	onMount(() => {
		if (!isIntroPlaying()) {
			visible = false;
			return;
		}
		const [animation] = shutter?.getAnimations() ?? [];
		if (!animation) return;
		if (isIntroSkipped() || Number(animation.currentTime) >= INTRO.shutterAt * 1000) revealIntro();
		if (animation.playState === 'finished') visible = false;
	});
</script>

{#if visible}
	<div class="intro-overlay" style={timing}>
		<div class="blade top" aria-hidden="true">
			<span class="corner top-left"></span>
			<span class="corner top-right"></span>
			<p class="rec"><span class="rec-dot"></span>REC</p>
			<p class="timecode">
				00:00{#each reels as reel (reel.name)}:<span class="reel"
						><span
							class="reel-strip"
							style="--steps: {reel.values.length}; --period: {seconds(reel.period)}"
						>
							{#each reel.values as value (value)}<span>{value}</span>{/each}
						</span></span
					>{/each}
			</p>
			<p class="name">{name}</p>
		</div>

		<div
			bind:this={shutter}
			class="blade bottom"
			onanimationstart={revealIntro}
			onanimationend={() => (visible = false)}
		>
			<span class="corner bottom-left" aria-hidden="true"></span>
			<span class="corner bottom-right" aria-hidden="true"></span>
			<p class="meta" aria-hidden="true">SP ▸ 4:3</p>
			<button type="button" class="skip" onclick={skipIntro}>Skip intro</button>
		</div>
	</div>
{/if}

<style>
	.intro-overlay {
		--film: #14110e;
		--frame-inset: clamp(1.25rem, 4vw, 3rem);

		display: none;
		position: fixed;
		inset: 0;
		z-index: 200;
		color: var(--film-text);
		font-family: var(--font-mono);
		pointer-events: none;
	}

	:global(html.intro) .intro-overlay {
		display: block;
	}

	.blade {
		position: absolute;
		left: 0;
		right: 0;
		height: calc(50% + 1px);
		background-color: var(--film);
		animation-duration: var(--shutter-duration);
		animation-delay: var(--shutter-at);
		animation-timing-function: var(--ease-in-out);
		animation-fill-mode: both;
	}

	.blade.top {
		top: 0;
		border-bottom: 1px solid color-mix(in srgb, var(--brass) 25%, transparent);
		animation-name: open-up;
	}

	.blade.bottom {
		bottom: 0;
		border-top: 1px solid color-mix(in srgb, var(--brass) 25%, transparent);
		animation-name: open-down;
	}

	:global(html.intro-skip) .blade {
		animation-delay: 0s;
		animation-duration: var(--skip-duration);
		animation-timing-function: var(--ease-out);
	}

	:global(html.intro-skip) .blade.top {
		animation-name: skip-up;
	}

	:global(html.intro-skip) .blade.bottom {
		animation-name: skip-down;
	}

	.corner {
		position: absolute;
		width: clamp(1.5rem, 4vw, 2.75rem);
		aspect-ratio: 1;
		border: 0 solid var(--film-text);
	}

	.top-left {
		top: var(--frame-inset);
		left: var(--frame-inset);
		border-top-width: 2px;
		border-left-width: 2px;
	}

	.top-right {
		top: var(--frame-inset);
		right: var(--frame-inset);
		border-top-width: 2px;
		border-right-width: 2px;
	}

	.bottom-left {
		bottom: var(--frame-inset);
		left: var(--frame-inset);
		border-bottom-width: 2px;
		border-left-width: 2px;
	}

	.bottom-right {
		right: var(--frame-inset);
		bottom: var(--frame-inset);
		border-right-width: 2px;
		border-bottom-width: 2px;
	}

	.rec,
	.timecode,
	.meta {
		position: absolute;
		margin: 0;
		font-size: 0.75rem;
		letter-spacing: 0.2em;
	}

	.rec {
		top: calc(var(--frame-inset) + 1.5rem);
		left: calc(var(--frame-inset) + 1.75rem);
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.rec-dot {
		width: 0.6rem;
		aspect-ratio: 1;
		border-radius: 50%;
		background-color: var(--rec);
		animation: blink 1s steps(1) infinite;
	}

	.timecode {
		top: calc(var(--frame-inset) + 1.5rem);
		right: calc(var(--frame-inset) + 1.75rem);
		color: var(--brass);
		font-variant-numeric: tabular-nums;
		line-height: 1;
	}

	.reel {
		display: inline-block;
		height: 1em;
		overflow: hidden;
		vertical-align: top;
	}

	.reel-strip {
		display: flex;
		flex-direction: column;
		animation: roll var(--period) steps(var(--steps)) infinite;
	}

	.meta {
		bottom: calc(var(--frame-inset) + 1.5rem);
		left: calc(var(--frame-inset) + 1.75rem);
		opacity: 0.7;
	}

	.name {
		position: absolute;
		bottom: 1.25rem;
		left: 50%;
		margin: 0;
		translate: -50% 0;
		font-family: var(--font-space);
		font-size: clamp(1.25rem, 4.5vw, 2.75rem);
		font-weight: 700;
		line-height: 1;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		white-space: pre;
	}

	.name::after {
		content: '';
		position: absolute;
		inset: 0;
		background-color: var(--film);
		transform-origin: right center;
		animation: type-on calc(var(--characters) * var(--type-step)) steps(var(--characters))
			var(--type-start) both;
	}

	.skip {
		position: absolute;
		bottom: calc(var(--frame-inset) + 1rem);
		left: 50%;
		translate: -50% 0;
		padding: 0.75rem 1.25rem;
		border: 1px solid color-mix(in srgb, var(--film-text) 45%, transparent);
		background: transparent;
		color: var(--film-text);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		cursor: pointer;
		pointer-events: auto;
		transition:
			border-color var(--duration-fast) var(--ease-out),
			transform var(--duration-press) var(--ease-out);
	}

	.skip:active {
		transform: scale(0.97);
	}

	.skip:focus-visible {
		outline-color: var(--brass);
	}

	@media (hover: hover) and (pointer: fine) {
		.skip:hover {
			border-color: var(--film-text);
		}
	}

	@keyframes open-up {
		to {
			transform: translateY(-100%);
		}
	}

	@keyframes open-down {
		to {
			transform: translateY(100%);
		}
	}

	@keyframes skip-up {
		to {
			transform: translateY(-100%);
		}
	}

	@keyframes skip-down {
		to {
			transform: translateY(100%);
		}
	}

	@keyframes type-on {
		to {
			transform: scaleX(0);
		}
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	@keyframes roll {
		to {
			transform: translateY(-100%);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.intro-overlay {
			display: none !important;
		}
	}
</style>

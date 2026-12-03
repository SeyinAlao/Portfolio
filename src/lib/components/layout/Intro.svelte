<script lang="ts">
	import { onMount } from 'svelte';
	import { profile } from '$lib/data/profile';
	import { isIntroPlaying, isIntroSkipped, revealIntro, skipIntro } from '$lib/intro/intro';
	import { INTRO, seconds } from '$lib/motion/tokens';

	const characters = [...`${profile.name.first} ${profile.name.last}`];
	const SECONDS_ON_REEL = 10;
	const digits = (count: number) =>
		Array.from({ length: count }, (_, value) => String(value).padStart(2, '0'));
	const reels = [
		{ name: 'seconds', values: digits(SECONDS_ON_REEL), period: SECONDS_ON_REEL },
		{ name: 'frames', values: digits(INTRO.framesPerSecond), period: 1 }
	];
	const timing = [
		`--type-start: ${seconds(INTRO.typeStart)}`,
		`--type-step: ${seconds(INTRO.typeStep)}`,
		`--type-fade: ${seconds(INTRO.typeFade)}`,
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
		<div class="blade top" aria-hidden="true"></div>
		<div
			bind:this={shutter}
			class="blade bottom"
			aria-hidden="true"
			onanimationstart={revealIntro}
			onanimationend={() => (visible = false)}
		></div>

		<div class="viewfinder" aria-hidden="true">
			<span class="corner top-left"></span>
			<span class="corner top-right"></span>
			<span class="corner bottom-left"></span>
			<span class="corner bottom-right"></span>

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
			<p class="name">
				{#each characters as character, index (index)}
					<span style="--i: {index}">{character}</span>
				{/each}
			</p>
			<p class="meta">SP ▸ 4:3</p>
		</div>

		<button type="button" class="skip" onclick={skipIntro}>Skip intro</button>
	</div>
{/if}

<style>
	.intro-overlay {
		--film: #14110e;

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
		animation-timing-function: cubic-bezier(0.7, 0, 0.2, 1);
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
	}

	:global(html.intro-skip) .blade.top {
		animation-name: skip-up;
	}

	:global(html.intro-skip) .blade.bottom {
		animation-name: skip-down;
	}

	.viewfinder {
		position: absolute;
		inset: clamp(1.25rem, 4vw, 3rem);
		animation: fade-out calc(var(--shutter-duration) / 2) linear var(--shutter-at) both;
	}

	:global(html.intro-skip) .viewfinder {
		animation: fade-out 0.01s linear both;
	}

	.corner {
		position: absolute;
		width: clamp(1.5rem, 4vw, 2.75rem);
		aspect-ratio: 1;
		border: 0 solid var(--film-text);
	}

	.top-left {
		top: 0;
		left: 0;
		border-top-width: 2px;
		border-left-width: 2px;
	}

	.top-right {
		top: 0;
		right: 0;
		border-top-width: 2px;
		border-right-width: 2px;
	}

	.bottom-left {
		bottom: 0;
		left: 0;
		border-bottom-width: 2px;
		border-left-width: 2px;
	}

	.bottom-right {
		right: 0;
		bottom: 0;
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
		top: 1.5rem;
		left: 1.75rem;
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
		top: 1.5rem;
		right: 1.75rem;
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
		bottom: 1.5rem;
		left: 1.75rem;
		opacity: 0.7;
	}

	.name {
		position: absolute;
		top: 50%;
		left: 50%;
		margin: 0;
		translate: -50% -50%;
		font-family: var(--font-space);
		font-size: clamp(1.25rem, 4.5vw, 2.75rem);
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		white-space: pre;
	}

	.name span {
		animation: type-on var(--type-fade) linear calc(var(--type-start) + var(--i) * var(--type-step))
			both;
	}

	.skip {
		position: absolute;
		bottom: clamp(2.25rem, 6vw, 4rem);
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
		animation: fade-out calc(var(--shutter-duration) / 2) linear var(--shutter-at) both;
	}

	.skip:hover {
		border-color: var(--film-text);
	}

	.skip:focus-visible {
		outline-color: var(--brass);
	}

	:global(html.intro-skip) .skip {
		visibility: hidden;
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

	@keyframes fade-out {
		to {
			opacity: 0;
		}
	}

	@keyframes type-on {
		from {
			opacity: 0;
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

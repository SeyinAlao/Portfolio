<script lang="ts">
	import { onMount } from 'svelte';
	import { profile } from '$lib/data/profile';
	import { isIntroCovering, isIntroPlaying, revealIntro } from '$lib/intro/intro';
	import { INTRO, seconds } from '$lib/motion/tokens';

	const characters = [...`${profile.name.first} ${profile.name.last}`];
	const timing = [
		`--type-start: ${seconds(INTRO.typeStart)}`,
		`--type-step: ${seconds(INTRO.typeStep)}`,
		`--shutter-at: ${seconds(INTRO.shutterAt)}`,
		`--shutter-duration: ${seconds(INTRO.shutterDuration)}`,
		`--skip-duration: ${seconds(INTRO.skipDuration)}`
	].join('; ');

	let visible = $state(true);
	let skipping = $state(false);
	let shutter = $state<HTMLDivElement>();
	const listeners = new AbortController();

	onMount(() => {
		if (!isIntroPlaying()) {
			visible = false;
			return;
		}
		if (catchUpWithShutter()) return;
		const options = { signal: listeners.signal, passive: true };
		window.addEventListener('keydown', skip, options);
		window.addEventListener('pointerdown', skip, options);
		return () => listeners.abort();
	});

	function catchUpWithShutter(): boolean {
		const [animation] = shutter?.getAnimations() ?? [];
		if (!animation || Number(animation.currentTime) < INTRO.shutterAt * 1000) return false;
		revealIntro();
		if (animation.playState !== 'finished') return false;
		finish();
		return true;
	}

	function skip() {
		if (!isIntroCovering()) return;
		skipping = true;
		revealIntro();
	}

	function finish() {
		listeners.abort();
		visible = false;
	}
</script>

{#if visible}
	<div class="intro-overlay" class:skipping style={timing}>
		<div class="blade top" aria-hidden="true"></div>
		<div
			bind:this={shutter}
			class="blade bottom"
			aria-hidden="true"
			onanimationstart={revealIntro}
			onanimationend={finish}
		></div>

		<div class="viewfinder" aria-hidden="true">
			<span class="corner top-left"></span>
			<span class="corner top-right"></span>
			<span class="corner bottom-left"></span>
			<span class="corner bottom-right"></span>

			<p class="rec"><span class="rec-dot"></span>REC</p>
			<p class="timecode"></p>
			<p class="name">
				{#each characters as character, index (index)}
					<span style="--i: {index}">{character}</span>
				{/each}
			</p>
			<p class="meta">SP ▸ 4:3</p>
		</div>

		<button type="button" class="skip" onclick={skip}>Skip intro</button>
	</div>
{/if}

<style>
	@property --tc-frame {
		syntax: '<integer>';
		inherits: false;
		initial-value: 0;
	}

	@property --tc-second {
		syntax: '<integer>';
		inherits: false;
		initial-value: 0;
	}

	.intro-overlay {
		--film: #14110e;

		display: none;
		position: fixed;
		inset: 0;
		z-index: 200;
		color: var(--film-text);
		font-family: var(--font-mono);
		animation: finish 0s calc(var(--shutter-at) + var(--shutter-duration)) both;
	}

	:global(html.intro) .intro-overlay {
		display: block;
	}

	:global(html.intro-open) .intro-overlay {
		pointer-events: none;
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
		border-bottom: 1px solid color-mix(in srgb, var(--brass) 55%, transparent);
		animation-name: open-up;
	}

	.blade.bottom {
		bottom: 0;
		border-top: 1px solid color-mix(in srgb, var(--brass) 55%, transparent);
		animation-name: open-down;
	}

	.skipping .blade {
		animation-delay: 0s;
		animation-duration: var(--skip-duration);
	}

	.skipping .blade.top {
		animation-name: skip-up;
	}

	.skipping .blade.bottom {
		animation-name: skip-down;
	}

	.viewfinder {
		position: absolute;
		inset: clamp(1.25rem, 4vw, 3rem);
		animation: fade-out calc(var(--shutter-duration) / 2) linear var(--shutter-at) both;
	}

	.skipping .viewfinder {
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
		counter-reset: tc-second var(--tc-second) tc-frame var(--tc-frame);
		animation:
			tc-frame 1s steps(25) infinite,
			tc-second 60s steps(60) infinite;
	}

	.timecode::after {
		content: '00:00:' counter(tc-second, decimal-leading-zero) ':'
			counter(tc-frame, decimal-leading-zero);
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
		opacity: 0;
		animation: type-on 0s calc(var(--type-start) + var(--i) * var(--type-step)) forwards;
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
		animation: fade-out calc(var(--shutter-duration) / 2) linear var(--shutter-at) both;
	}

	.skip:hover {
		border-color: var(--film-text);
	}

	.skip:focus-visible {
		outline-color: var(--brass);
	}

	.skipping .skip {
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
		to {
			opacity: 1;
		}
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	@keyframes tc-frame {
		to {
			--tc-frame: 25;
		}
	}

	@keyframes tc-second {
		to {
			--tc-second: 60;
		}
	}

	@keyframes finish {
		to {
			visibility: hidden;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.intro-overlay {
			display: none !important;
		}
	}
</style>

<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	import { browser } from '$app/environment';
	import { asset } from '$app/paths';
	import poster from '$lib/assets/hero/gallery-room.jpg?enhanced';
	import { playInView } from '$lib/motion/play-in-view';
	import HeroArt from './HeroArt.svelte';
	import { hung } from './fixtures';
	import { LOOP_SOURCES, pickLoopSource } from './loop-source';
	import { pictureLights } from './picture-lights.svelte';

	interface NetworkInformation {
		saveData?: boolean;
	}

	function canPlay(type: string): CanPlayTypeResult {
		return document.createElement('video').canPlayType(type);
	}

	const loopMedia = new MediaQuery(
		'(min-width: 48rem) and (prefers-reduced-motion: no-preference)',
		false
	);
	const saveData =
		browser &&
		(navigator as Navigator & { connection?: NetworkInformation }).connection?.saveData === true;
	const loopSource = browser ? pickLoopSource(LOOP_SOURCES, canPlay) : undefined;
	const loopAllowed = $derived(loopMedia.current && !saveData);

	let playing = $state(false);
</script>

<div class="backdrop hero-viewport" aria-hidden="true">
	<div class="hero-stage">
		<enhanced:img class="frame" src={poster} alt="" sizes="100vw" fetchpriority="high" />

		{#if loopAllowed && loopSource}
			<video
				class="frame"
				class:playing
				muted
				loop
				playsinline
				preload="none"
				src={asset(loopSource.path)}
				tabindex="-1"
				onplaying={() => (playing = true)}
				{@attach playInView}
			></video>
		{/if}

		<HeroArt />

		{#if pictureLights.enabled}
			{#each hung as { exhibit: { slug } } (slug)}
				<img
					class="frame light"
					src={asset(`/hero/light-${slug}.webp`)}
					alt=""
					decoding="async"
					style="opacity: {pictureLights.level(slug)}"
				/>
			{/each}
		{/if}
	</div>

	<div class="scrim"></div>

	{#if pictureLights.enabled}
		<div class="hero-stage">
			<HeroArt lit />
		</div>
	{/if}
</div>

<style>
	.backdrop {
		z-index: -1;
		background: #1b1815;
		mask-image: linear-gradient(to bottom, black 82%, transparent);
	}

	.scrim {
		position: absolute;
		inset: 0;
		background:
			linear-gradient(
				to right,
				rgb(14 12 10 / 0.8),
				rgb(14 12 10 / 0.4) 50%,
				rgb(14 12 10 / 0.05) 75%
			),
			linear-gradient(to top, rgb(14 12 10 / 0.5), transparent 40%);
	}

	:global(html:not(.dark)) .backdrop {
		background: var(--bg);
	}

	:global(html:not(.dark)) .scrim {
		background:
			linear-gradient(
				to right,
				rgb(244 240 233 / 0.94),
				rgb(244 240 233 / 0.82) 30%,
				rgb(244 240 233 / 0.25) 55%,
				rgb(244 240 233 / 0) 72%
			),
			linear-gradient(to top, rgb(244 240 233 / 0.6), transparent 35%),
			linear-gradient(to bottom, rgb(244 240 233 / 0.35), transparent 20%);
	}

	@media (width < 64rem) {
		.scrim {
			background:
				linear-gradient(rgb(14 12 10 / 0.6), rgb(14 12 10 / 0.6)),
				linear-gradient(to top, rgb(14 12 10 / 0.5), transparent 40%);
		}

		:global(html:not(.dark)) .scrim {
			background:
				linear-gradient(rgb(244 240 233 / 0.78), rgb(244 240 233 / 0.78)),
				linear-gradient(to top, rgb(244 240 233 / 0.6), transparent 35%);
		}
	}

	:global(html:not(.dark)) .frame {
		filter: sepia(0.12) brightness(1.12) contrast(0.92);
	}

	.frame {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	video {
		opacity: 0;
		transition: opacity 1.2s var(--ease-out);
	}

	video.playing {
		opacity: 1;
	}

	.light {
		mix-blend-mode: screen;
		transition: opacity 700ms var(--ease-out);
	}

	@supports (animation-timeline: view()) {
		:global(html.motion) .backdrop {
			animation: leave linear both;
			animation-timeline: view();
			animation-range: exit 0% exit 90%;
		}
	}

	@keyframes leave {
		to {
			opacity: 0;
			scale: 1.05;
		}
	}
</style>

<script lang="ts">
	import { asset } from '$app/paths';
	import poster from '$lib/assets/hero/gallery-room.jpg?enhanced';
	import { playInView } from '$lib/motion/play-in-view';

	const LOOP_MEDIA = '(min-width: 48rem) and (prefers-reduced-motion: no-preference)';

	type NetworkInformation = { saveData?: boolean };

	let loopAllowed = $state(false);
	let playing = $state(false);

	const decideLoop = () => {
		const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
		if (connection?.saveData) return;

		const media = matchMedia(LOOP_MEDIA);
		const sync = () => (loopAllowed = media.matches);
		sync();
		media.addEventListener('change', sync);
		return () => media.removeEventListener('change', sync);
	};
</script>

<div class="backdrop" aria-hidden="true" {@attach decideLoop}>
	<enhanced:img class="frame" src={poster} alt="" sizes="100vw" fetchpriority="high" />

	{#if loopAllowed}
		<video
			class="frame"
			class:playing
			muted
			loop
			playsinline
			preload="none"
			tabindex="-1"
			onplaying={() => (playing = true)}
			{@attach playInView}
		>
			<source src={asset('/hero/gallery-room.webm')} type="video/webm" />
			<source src={asset('/hero/gallery-room.mp4')} type="video/mp4" />
		</video>
	{/if}
</div>

<style>
	.backdrop {
		position: absolute;
		inset: 0;
		z-index: -1;
		overflow: hidden;
		background: #1b1815;
		mask-image: linear-gradient(to bottom, black 82%, transparent);
	}

	.backdrop::after {
		content: '';
		position: absolute;
		inset: 0;
		background:
			linear-gradient(
				to right,
				rgb(14 12 10 / 0.78),
				rgb(14 12 10 / 0.35) 55%,
				rgb(14 12 10 / 0.1)
			),
			linear-gradient(to top, rgb(14 12 10 / 0.55), transparent 45%);
	}

	.frame {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 62% 50%;
	}

	video {
		opacity: 0;
		transition: opacity 1.2s var(--ease-out);
	}

	video.playing {
		opacity: 1;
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

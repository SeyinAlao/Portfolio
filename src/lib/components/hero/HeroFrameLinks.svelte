<script lang="ts">
	import { exhibits } from '$lib/data/projects';
	import { fixtures, pictureLights, type Outline } from './picture-lights.svelte';

	const CONTROLS_MEDIA = '(min-width: 64rem) and (hover: hover) and (pointer: fine)';

	const hung = exhibits.filter((exhibit) => exhibit.slug in fixtures);

	const place = ({ left, top, width, height }: Outline) =>
		`left: ${left}%; top: ${top}%; width: ${width}%; height: ${height}%`;

	const enable = () => {
		const media = matchMedia(CONTROLS_MEDIA);
		const sync = () => (pictureLights.enabled = media.matches);
		sync();
		media.addEventListener('change', sync);
		return () => media.removeEventListener('change', sync);
	};

	function lightBeforeLeaving(event: MouseEvent, slug: string) {
		if (pictureLights.isLit(slug)) return;
		event.preventDefault();
		pictureLights.toggle(slug);
	}
</script>

<div class="frame-links hero-viewport" {@attach enable}>
	<ul class="hero-stage">
		{#each hung as exhibit (exhibit.slug)}
			{@const fixture = fixtures[exhibit.slug]}
			<li style={place(fixture.frame)}>
				<a
					href="#work-{exhibit.slug}"
					aria-label="{exhibit.title}, see it in Selected work"
					onpointerenter={() => (pictureLights.hovered = exhibit.slug)}
					onpointerleave={() => (pictureLights.hovered = null)}
					onfocus={() => (pictureLights.hovered = exhibit.slug)}
					onblur={() => (pictureLights.hovered = null)}
					onclick={(event) => lightBeforeLeaving(event, exhibit.slug)}
				></a>
			</li>
			<li style={place(fixture.cord)}>
				<button
					type="button"
					class="cord"
					aria-pressed={pictureLights.isLit(exhibit.slug)}
					aria-label="Light over {exhibit.title}"
					onclick={() => pictureLights.toggle(exhibit.slug)}
				></button>
			</li>
		{/each}
	</ul>
</div>

<style>
	.frame-links {
		z-index: 1;
		display: none;
		pointer-events: none;
	}

	@media (min-width: 64rem) and (hover: hover) and (pointer: fine) {
		.frame-links {
			display: block;
		}
	}

	li {
		position: absolute;
		pointer-events: auto;
	}

	a,
	.cord {
		position: absolute;
		inset: 0;
		border-radius: 0.25rem;
		cursor: pointer;
	}

	.cord {
		inset: -0.25rem -0.625rem;
	}

	a:focus-visible,
	.cord:focus-visible {
		outline-color: #f6f2ea;
		outline-offset: 2px;
	}
</style>

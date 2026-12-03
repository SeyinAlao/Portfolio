<script lang="ts">
	import { projectAnchorId, type FeaturedProject } from '$lib/data/projects';
	import Polaroid from '$lib/components/ui/Polaroid.svelte';

	let { project, index }: { project: FeaturedProject; index: number } = $props();

	const anchorId = $derived(projectAnchorId(project.slug));
	const number = $derived(String(index + 1).padStart(3, '0'));
	const tilt = $derived(index % 2 === 0 ? '-1.5deg' : '1.5deg');
</script>

<article
	id={anchorId}
	tabindex="-1"
	aria-labelledby="{anchorId}-title"
	class="group grid scroll-mt-24 grid-cols-1 gap-8 border-b border-(--line) py-14 outline-none md:grid-cols-[80px_1fr_minmax(0,300px)] md:gap-12"
>
	<span class="pt-2 font-mono text-[10px] tracking-widest text-soft" aria-hidden="true">
		{number}
	</span>

	<div class="flex max-w-2xl flex-col">
		<h3
			id="{anchorId}-title"
			class="mb-2 font-space text-3xl font-bold tracking-tighter text-ink uppercase md:text-5xl"
		>
			{project.title}
		</h3>
		<p class="mb-6 font-mono text-[10px] tracking-widest text-soft">{project.year}</p>

		<p class="mb-4 text-sm leading-relaxed text-ink md:text-base">{project.summary}</p>
		<ul class="mb-8 space-y-2 text-sm leading-relaxed text-ink-muted">
			{#each project.highlights as highlight (highlight)}
				<li class="relative pl-4 before:absolute before:left-0 before:content-['–']">
					{highlight}
				</li>
			{/each}
		</ul>

		<ul class="mb-8 flex flex-wrap gap-3" aria-label="Tech stack">
			{#each project.stack as tech (tech)}
				<li
					class="border border-(--line) px-3 py-1 font-mono text-[9px] tracking-[0.2em] text-ink uppercase"
				>
					{tech}
				</li>
			{/each}
		</ul>

		<div class="flex flex-wrap gap-8">
			{#if project.links.live}
				<a
					href={project.links.live}
					target="_blank"
					rel="external noopener noreferrer"
					class="group/link flex items-center gap-2 font-mono text-[10px] tracking-widest text-ink uppercase transition-colors hover:text-green"
				>
					Live site<span class="sr-only">: {project.title}</span>
					<span class="transition-transform group-hover/link:translate-x-1" aria-hidden="true">
						→
					</span>
				</a>
			{/if}
			{#if project.links.source}
				<a
					href={project.links.source}
					target="_blank"
					rel="external noopener noreferrer"
					class="font-mono text-[10px] tracking-widest text-soft uppercase transition-colors hover:text-ink"
				>
					GitHub<span class="sr-only">: {project.title} source code</span>
				</a>
			{/if}
		</div>
	</div>

	<Polaroid
		title={project.title}
		screenshot={project.screenshot}
		class="w-full max-w-[300px] rotate-(--tilt) transition-transform duration-500 ease-out group-hover:rotate-0 md:mt-2"
		style="--tilt: {tilt}"
	/>
</article>

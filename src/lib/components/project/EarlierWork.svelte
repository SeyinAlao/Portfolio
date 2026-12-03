<script lang="ts">
	import { earlierProjects } from '$lib/data/projects';
</script>

<div class="mt-24">
	<h3 class="mb-8 font-mono text-[10px] font-bold tracking-widest text-ink uppercase">
		Earlier work
	</h3>

	<ul class="border-t border-(--line)">
		{#each earlierProjects as project (project.url)}
			<li
				class="grid grid-cols-1 gap-2 border-b border-(--line) py-5 md:grid-cols-[minmax(0,240px)_1fr_auto] md:items-baseline md:gap-8"
			>
				<a
					href={project.url}
					target="_blank"
					rel="external noopener noreferrer"
					class="font-space text-sm font-bold tracking-tight text-ink uppercase transition-colors hover:text-green"
				>
					{project.title}
					<span aria-hidden="true">↗</span>
				</a>
				<p class="text-sm leading-relaxed text-ink-muted">
					{project.summary}
					<span class="mt-1 block font-mono text-[9px] tracking-[0.2em] text-soft uppercase">
						{project.stack.join(' · ')}
					</span>
				</p>
				<span class="font-mono text-[10px] tracking-widest text-soft">{project.year}</span>
			</li>
		{/each}
	</ul>
</div>

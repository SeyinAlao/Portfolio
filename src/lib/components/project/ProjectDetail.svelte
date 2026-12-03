<script lang="ts">
	// Single source of truth for project data - see $lib/data/projects.ts.
	// (Previously this component held its own hardcoded copy that had
	// drifted out of sync and was missing a project entirely.)
	import { projects } from '$lib/data/projects';

	function hideBrokenImage(e: Event) {
		(e.currentTarget as HTMLImageElement).style.visibility = 'hidden';
	}
</script>

<section id="projects" class="relative z-10 border-t border-[var(--line)] bg-[var(--bg)] py-32">
	<div class="mx-auto max-w-[1200px] px-6 md:px-13">
		<div
			class="mb-20 flex items-center gap-4 font-mono text-[9px] tracking-[0.22em] text-soft uppercase"
		>
			<span>Projects // The Proof</span>
			<div class="h-px flex-1 bg-[var(--line)]"></div>
		</div>

		<div class="flex flex-col border-t border-[var(--line)]">
			{#each projects as project (project.id)}
				<div
					class="group relative -mx-4 grid min-h-[300px] grid-cols-1 gap-6 overflow-hidden border-b border-[var(--line)] px-4 py-12 transition-colors duration-500 md:-mx-8 md:grid-cols-[100px_1fr_auto] md:gap-12 md:px-8"
				>
					<div
						class="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden opacity-0 transition-all duration-700 ease-in-out group-hover:opacity-100"
					>
						{#if project.image}
							<img
								src={project.image}
								alt=""
								onerror={hideBrokenImage}
								class="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-2xl transition-transform duration-1000 group-hover:scale-110 dark:opacity-60"
							/>

							<img
								src={project.image}
								alt={project.title}
								onerror={hideBrokenImage}
								class="relative z-10 h-full w-full scale-95 object-contain p-4 drop-shadow-2xl transition-all duration-1000 ease-out group-hover:scale-100 md:p-8"
							/>
						{/if}

						<div
							class="absolute inset-0 bg-gradient-to-r from-[var(--bg)]/10 via-transparent to-[var(--ink)]/80"
						></div>
					</div>

					<div
						class="pointer-events-none relative z-10 pt-2 font-mono text-[10px] tracking-widest text-soft transition-all duration-500 ease-out group-hover:translate-x-4 group-hover:opacity-0"
					>
						{project.id}
					</div>

					<div
						class="pointer-events-none relative z-10 flex max-w-2xl flex-col transition-all delay-75 duration-500 ease-out group-hover:translate-y-4 group-hover:opacity-0"
					>
						<h3
							class="mb-4 font-space text-3xl font-bold tracking-tighter text-ink uppercase md:text-5xl"
						>
							{project.title}
						</h3>
						<p class="mb-8 text-sm leading-relaxed text-ink-muted md:text-base">
							{project.description}
						</p>

						<div class="flex flex-wrap gap-3">
							{#each project.stack as tech (tech)}
								<span
									class="border border-[var(--line)] px-3 py-1 font-mono text-[9px] tracking-[0.2em] text-ink uppercase"
								>
									{tech}
								</span>
							{/each}
						</div>
					</div>

					<div
						class="relative z-20 flex items-center justify-start gap-8 pt-4 transition-colors duration-500 md:flex-col md:items-end md:justify-end md:gap-4 md:pt-2"
					>
						{#if project.link}
							<a
								href={project.link}
								target="_blank"
								rel="external noopener noreferrer"
								class="flex items-center gap-2 font-mono text-[10px] tracking-widest text-ink uppercase transition-all duration-300 group-hover:text-white hover:scale-105"
							>
								Live Site <span class="transition-transform group-hover:translate-x-1">→</span>
							</a>
						{/if}

						{#if project.github}
							<a
								href={project.github}
								target="_blank"
								rel="external noopener noreferrer"
								class="flex items-center gap-2 font-mono text-[10px] tracking-widest text-soft uppercase transition-all duration-300 group-hover:text-white/70 hover:scale-105 hover:!text-white"
							>
								GitHub
							</a>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

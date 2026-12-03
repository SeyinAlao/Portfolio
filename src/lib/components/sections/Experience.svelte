<script lang="ts">
	import { experience } from '$lib/data/experience';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
</script>

<section id="experience" aria-labelledby="experience-heading" class="relative z-10 bg-(--bg) py-28">
	<div class="mx-auto max-w-[1080px] px-6 md:px-[52px]">
		<SectionHeading id="experience-heading" label="Experience" />

		<ol class="flex flex-col">
			{#each experience as role (role.organisation + role.period)}
				<li
					class="grid grid-cols-1 gap-6 border-t border-(--line) py-9 last:border-b md:grid-cols-[160px_1fr_auto] md:gap-12"
				>
					<span class="pt-1 font-mono text-[10px] tracking-widest text-soft">{role.period}</span>

					<div>
						<h3
							class="mb-2 font-space text-lg leading-tight font-bold tracking-wider text-ink uppercase md:text-2xl"
						>
							{role.title}
						</h3>
						<p class="mb-4 text-sm text-green italic">{role.organisation}</p>
						<ul class="max-w-xl space-y-2 text-sm leading-relaxed text-ink-muted">
							{#each role.highlights as highlight (highlight)}
								<li class="relative pl-4 before:absolute before:left-0 before:content-['–']">
									{highlight}
								</li>
							{/each}
						</ul>
					</div>

					<div class="hidden md:block">
						<span
							class="border border-(--line) px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-soft uppercase"
						>
							{role.location}
						</span>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

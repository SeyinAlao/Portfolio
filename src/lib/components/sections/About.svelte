<script lang="ts">
	import { about } from '$lib/data/about';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Terminal from '$lib/components/ui/Terminal.svelte';
</script>

<section
	id="about"
	aria-labelledby="about-heading"
	class="relative z-10 border-t border-(--line) bg-(--bg) py-32 render-when-near"
>
	<div class="mx-auto max-w-[1200px] px-6 md:px-[52px]">
		<SectionHeading id="about-heading" label="About // System & Soul" />

		<div class="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-24">
			<div class="flex flex-col gap-16 pt-2 lg:col-span-4">
				<div class="border-l-[3px] border-green pl-5">
					<span class="mb-2 block font-mono text-[9px] tracking-[0.3em] text-soft uppercase">
						Operating From
					</span>
					<span class="font-space text-2xl font-medium tracking-tight text-ink uppercase">
						Lagos, NG
					</span>
				</div>

				<div class="space-y-6">
					<h3 class="font-mono text-[10px] font-bold tracking-widest text-ink uppercase">
						Current Rotation
					</h3>
					<dl class="space-y-4">
						{#each about.shelf as item (item.label)}
							<div class="flex flex-col gap-1">
								<dt class="font-mono text-[9px] text-soft uppercase">{item.label}</dt>
								<dd class="text-sm font-medium text-ink/90 italic">{item.value}</dd>
							</div>
						{/each}
					</dl>
				</div>
			</div>

			<div class="space-y-12 lg:col-span-8">
				<div class="max-w-2xl">
					<p
						class="mb-8 font-space text-3xl leading-tight font-bold tracking-tighter uppercase md:text-5xl"
					>
						Engineering products <br />
						<span class="font-normal text-green italic">people actually want</span> <br />
						to use.
					</p>

					<div class="space-y-6 font-sans text-sm leading-[1.8] text-ink-muted md:text-base">
						{#each about.paragraphs as paragraph, i (i)}
							<p>
								{#each paragraph as segment, j (j)}
									{#if typeof segment === 'string'}{segment}{:else}<b>{segment.strong}</b>{/if}
								{/each}
							</p>
						{/each}
					</div>
				</div>

				<div class="border-t border-(--line) pt-8">
					<h3 class="mb-6 font-mono text-[9px] font-normal tracking-widest text-soft uppercase">
						Interactive Console
					</h3>
					<Terminal />
					<p class="mt-4 font-mono text-[9px] text-soft italic">
						Hint: type 'skills', 'socials' or 'whoami'.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

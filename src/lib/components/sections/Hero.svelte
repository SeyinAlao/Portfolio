<script lang="ts">
	import { asset } from '$app/paths';
	import { profile } from '$lib/data/profile';
	import { featuredProjects } from '$lib/data/projects';
	import { revealHeading, revealTagline } from '$lib/motion/hero-reveal';
	import { ENTRANCE, seconds } from '$lib/motion/tokens';
	import PolaroidStack from '$lib/components/hero/PolaroidStack.svelte';
</script>

<section class="relative flex min-h-[90dvh] flex-col justify-center px-6 pt-20 md:px-[52px]">
	<div class="flex flex-col gap-12">
		<div
			class="intro-entrance flex items-center justify-between"
			style="--delay: {seconds(ENTRANCE.meta)}"
		>
			<div class="flex items-center gap-4">
				<div class="h-px w-8 bg-(--line)" aria-hidden="true"></div>
				<p class="font-mono text-[10px] tracking-[0.2em] text-soft uppercase">{profile.role}</p>
			</div>
			<ul class="flex gap-6">
				{#each profile.socials as link (link.label)}
					<li>
						<a
							href={link.href}
							target="_blank"
							rel="external noopener noreferrer"
							class="font-mono text-[9px] uppercase transition-colors hover:text-green"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>

		<div class="grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
			<div class="py-6 md:py-10">
				<h1
					{@attach revealHeading}
					class="font-space text-[clamp(44px,12vw,110px)] leading-[0.85] font-bold tracking-[-0.02em] text-ink uppercase md:text-[clamp(48px,6.4vw,104px)]"
				>
					{profile.name.first}<br />
					<span class="font-normal text-green italic">{profile.name.last}.</span>
				</h1>
				<p
					{@attach revealTagline}
					class="mt-8 max-w-md font-mono text-[10px] leading-relaxed tracking-[0.2em] text-soft uppercase"
				>
					{profile.tagline}
				</p>
			</div>

			<PolaroidStack
				projects={featuredProjects}
				class="intro-entrance aspect-[4/3] w-full md:aspect-[5/4]"
				style="--delay: {seconds(ENTRANCE.stack)}"
			/>
		</div>

		<div
			class="intro-entrance flex flex-col items-end justify-between gap-8 border-t border-(--line) pt-10 md:flex-row"
			style="--delay: {seconds(ENTRANCE.footer)}"
		>
			<a
				href={asset(profile.cv.file)}
				download
				class="group flex items-center gap-4 bg-ink px-8 py-4 font-mono text-[10px] tracking-widest text-(--bg) uppercase transition-[background-color,scale] duration-200 ease-out hover:bg-green active:scale-[0.97]"
			>
				{profile.cv.label}
				<span class="transition-transform group-hover:translate-y-0.5" aria-hidden="true">↓</span>
			</a>

			<p class="text-right font-mono text-[9px] leading-loose tracking-widest text-soft uppercase">
				<span class="block">{profile.location}</span>
				<span class="block">{profile.availability}</span>
			</p>
		</div>
	</div>
</section>

<script lang="ts">
	import { experience } from '$lib/data/experience';
	import { onCapableDevice } from '$lib/motion/capable';
	import FilmFrame from '$lib/components/experience/FilmFrame.svelte';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';

	const contactSheet = onCapableDevice(() =>
		import('$lib/motion/contact-sheet').then((module) => module.contactSheet)
	);
	const frameNumber = (index: number) => String(experience.length - index).padStart(2, '0');
</script>

<section
	id="experience"
	aria-labelledby="experience-heading"
	class="relative z-10 bg-(--bg) py-32 render-when-near"
>
	<div class="mx-auto max-w-[1080px] px-6 md:px-[52px]">
		<SectionHeading id="experience-heading" label="Experience // Contact sheet" />

		<ol class="flex flex-col gap-5" {@attach contactSheet}>
			{#each experience as role, index (role.organisation + role.start.year + role.start.month)}
				<FilmFrame {role} frame={frameNumber(index)} />
			{/each}
		</ol>
	</div>
</section>

<script lang="ts">
	import { featuredProjects } from '$lib/data/projects';
	import EarlierWork from '$lib/components/project/EarlierWork.svelte';
	import FeaturedProjectEntry from '$lib/components/project/FeaturedProjectEntry.svelte';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
</script>

<section
	id="projects"
	aria-labelledby="projects-heading"
	class="relative z-10 border-t border-(--line) bg-(--bg) py-32"
>
	<div class="mx-auto max-w-[1200px] px-6 md:px-13">
		<SectionHeading id="projects-heading" label="Projects // The Proof" />

		<div class="border-t border-(--line)">
			{#each featuredProjects as project, index (project.slug)}
				<FeaturedProjectEntry {project} {index} />
			{/each}
		</div>

		<EarlierWork />
	</div>
</section>

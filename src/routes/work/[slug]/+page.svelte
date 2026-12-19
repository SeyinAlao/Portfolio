<script lang="ts">
	import Seo from '$lib/components/layout/Seo.svelte';
	import CaseStudy from '$lib/components/work/CaseStudy.svelte';
	import { site } from '$lib/config/site';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Seo title="{data.exhibit.title} case study | {site.name}" description={data.study.description} />

<CaseStudy study={data.study} exhibit={data.exhibit} />

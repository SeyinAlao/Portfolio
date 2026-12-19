<script lang="ts">
	import { page } from '$app/state';
	import { absoluteUrl, site } from '$lib/config/site';
	import { jsonLdScript, personSchema } from '$lib/seo/structured-data';

	interface Props {
		title?: string;
		description?: string;
	}

	let { title = site.title, description = site.description }: Props = $props();

	const canonical = $derived(absoluteUrl(page.url.pathname));
	const ogImage = absoluteUrl(site.ogImage.path);
	const structuredData = jsonLdScript(personSchema);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="author" content={site.name} />
	<link rel="canonical" href={canonical} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content={site.locale} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:type" content={site.ogImage.type} />
	<meta property="og:image:width" content={String(site.ogImage.width)} />
	<meta property="og:image:height" content={String(site.ogImage.height)} />
	<meta property="og:image:alt" content={site.ogImage.alt} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />
	<meta name="twitter:image:alt" content={site.ogImage.alt} />

	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static, escaped JSON built at compile time -->
	{@html structuredData}
</svelte:head>

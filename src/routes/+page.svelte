<script lang="ts">
	import Seo from '$lib/components/layout/Seo.svelte';
	import About from '$lib/components/sections/About.svelte';
	import Contact from '$lib/components/sections/Contact.svelte';
	import Experience from '$lib/components/sections/Experience.svelte';
	import Hero from '$lib/components/sections/Hero.svelte';
	import Prints from '$lib/components/sections/Prints.svelte';
	import ProofStrip from '$lib/components/sections/ProofStrip.svelte';
	import Studies from '$lib/components/sections/Studies.svelte';
	import Work from '$lib/components/sections/Work.svelte';
	import VisitorsBook from '$lib/components/sections/VisitorsBook.svelte';
	import Writing from '$lib/components/sections/Writing.svelte';
</script>

<Seo />

<Hero />
<ProofStrip />
<Work />
<Experience />
<Studies />
<Writing />
<About />
<Prints />
<div class="closing">
	<Contact />
	<VisitorsBook />
</div>

<style>
	.closing {
		min-height: calc(100lvh - var(--header-height));
	}
</style>

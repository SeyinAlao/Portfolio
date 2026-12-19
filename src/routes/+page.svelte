<script lang="ts">
	import HeroScene from '$lib/components/hero/HeroScene.svelte';
	import Seo from '$lib/components/layout/Seo.svelte';
	import About from '$lib/components/sections/About.svelte';
	import Contact from '$lib/components/sections/Contact.svelte';
	import Experience from '$lib/components/sections/Experience.svelte';
	import Hero from '$lib/components/sections/Hero.svelte';
	import ProofStrip from '$lib/components/sections/ProofStrip.svelte';
	import Studies from '$lib/components/sections/Studies.svelte';
	import Work from '$lib/components/sections/Work.svelte';
	import Writing from '$lib/components/sections/Writing.svelte';
</script>

<Seo />

<HeroScene />
<Hero />
<ProofStrip />
<Work />
<Experience />
<Studies />
<Writing />
<About />
<Contact />

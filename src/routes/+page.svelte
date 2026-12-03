<script lang="ts">
	import Seo from '$lib/components/layout/Seo.svelte';
	import About from '$lib/components/sections/About.svelte';
	import Contact from '$lib/components/sections/Contact.svelte';
	import Experience from '$lib/components/sections/Experience.svelte';
	import Hero from '$lib/components/sections/Hero.svelte';
	import Projects from '$lib/components/sections/Projects.svelte';
</script>

<Seo />

<div class="min-h-screen bg-(--bg) selection:bg-green selection:text-ink">
	<Hero />
	<Projects />
	<About />
	<Experience />
	<Contact />
</div>

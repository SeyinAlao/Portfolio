<script lang="ts">
	import type { Component } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import { whenNearViewport } from '$lib/motion/triggers';
	import { canRenderHeroScene } from '$lib/utils/browser';

	let Terminal = $state.raw<Component>();

	const loadNearViewport: Attachment<HTMLElement> = (slot) => {
		if (!canRenderHeroScene()) return;
		return whenNearViewport(slot, () => {
			import('$lib/components/ui/Terminal.svelte').then((module) => (Terminal = module.default));
		});
	};
</script>

<div class="hidden border-t border-(--line) pt-8 capable:block">
	<h3 class="mb-6 font-mono text-[9px] font-normal tracking-widest text-soft uppercase">
		Interactive Console
	</h3>
	<div
		class="h-84 w-full max-w-3xl overflow-hidden rounded-lg border border-white/10 bg-[#0F0F0F] shadow-2xl"
		{@attach loadNearViewport}
	>
		{#if Terminal}<Terminal />{/if}
	</div>
	<p class="mt-4 font-mono text-[9px] text-soft italic">
		Hint: type 'skills', 'socials' or 'whoami'.
	</p>
</div>

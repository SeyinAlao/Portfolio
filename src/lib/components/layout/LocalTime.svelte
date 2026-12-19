<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { HOME_CITY, localTime, msUntilNextMinute } from '$lib/utils/local-time';

	let now = $state<Date | null>(null);
	const local = $derived(now && localTime(now));

	const clock: Attachment = () => {
		let timer: ReturnType<typeof setTimeout>;
		const update = () => {
			const current = new Date();
			now = current;
			timer = setTimeout(update, msUntilNextMinute(current));
		};
		update();
		return () => clearTimeout(timer);
	};
</script>

<p class="local-time" {@attach clock}>
	{#if local}
		<span class="dot" class:daytime={local.daytime} aria-hidden="true"></span>
		<span>{local.time} in {HOME_CITY}</span>
	{/if}
</p>

<style>
	.local-time {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
		min-height: 1lh;
		color: var(--ink-3);
		font-size: 0.8125rem;
		line-height: 1.5;
		font-variant-numeric: tabular-nums;
	}

	.dot {
		flex: none;
		width: 0.375rem;
		aspect-ratio: 1;
		border-radius: 50%;
		background-color: var(--ink-4);
		translate: 0 -0.1em;
	}

	.dot.daytime {
		background-color: var(--green);
	}
</style>

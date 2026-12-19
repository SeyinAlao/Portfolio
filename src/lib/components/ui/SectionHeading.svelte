<script lang="ts">
	let { id, label }: { id: string; label: string } = $props();
</script>

<div class="mb-20 flex items-center gap-4">
	<h2 {id} class="font-mono text-[9px] font-normal tracking-[0.22em] text-ink-3 uppercase">
		{label}
	</h2>
	<div class="h-px flex-1 bg-(--line)" aria-hidden="true"></div>
</div>

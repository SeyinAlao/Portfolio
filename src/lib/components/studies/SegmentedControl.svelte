<script lang="ts">
	const options = ['Day', 'Week', 'Month'] as const;
	let selected = $state<(typeof options)[number]>('Week');
	const index = $derived(options.indexOf(selected));
</script>

<div
	class="segmented"
	role="radiogroup"
	aria-label="Range"
	style="--index: {index}; --count: {options.length}"
>
	<span class="indicator" aria-hidden="true"></span>
	{#each options as option (option)}
		<label>
			<input type="radio" name="study-range" value={option} bind:group={selected} />
			<span>{option}</span>
		</label>
	{/each}
</div>
<p class="readout">Showing this {selected.toLowerCase()}</p>

<style>
	.segmented {
		position: relative;
		display: grid;
		grid-template-columns: repeat(var(--count), 1fr);
		width: min(100%, 16rem);
		padding: 0.1875rem;
		border-radius: 0.625rem;
		background-color: var(--bg);
		box-shadow: inset 0 0 0 1px var(--line);
	}

	.indicator {
		position: absolute;
		inset: 0.1875rem auto 0.1875rem 0.1875rem;
		width: calc((100% - 0.375rem) / var(--count));
		border-radius: 0.5rem;
		background-color: var(--paper);
		box-shadow:
			0 0 0 1px var(--line),
			0 1px 2px rgb(0 0 0 / 0.08);
		translate: calc(var(--index) * 100%) 0;
		transition: translate 250ms var(--ease-out);
	}

	label {
		position: relative;
		padding: 0.375rem 0;
		color: var(--ink-3);
		font-size: 0.8125rem;
		text-align: center;
		cursor: pointer;
		transition: color 200ms ease;
	}

	label:has(input:checked) {
		color: var(--ink);
	}

	label:has(input:focus-visible) {
		outline: 2px solid var(--green);
		outline-offset: 2px;
		border-radius: 0.5rem;
	}

	input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}

	.readout {
		margin-top: 0.75rem;
		color: var(--ink-3);
		font-size: 0.8125rem;
	}
</style>

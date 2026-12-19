<script lang="ts">
	const full = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });
	const compact = new Intl.NumberFormat('en-NG', {
		style: 'currency',
		currency: 'NGN',
		notation: 'compact',
		maximumFractionDigits: 2
	});

	let raw = $state('1250000');
	const amount = $derived(Number(raw.replace(/\D/g, '')) || 0);
</script>

<label class="field">
	<span>Amount in naira</span>
	<input
		inputmode="numeric"
		autocomplete="off"
		maxlength="12"
		bind:value={raw}
		oninput={() => (raw = raw.replace(/\D/g, ''))}
	/>
</label>
<p class="full" aria-live="polite">{full.format(amount)}</p>
<p class="compact">{compact.format(amount)}</p>

<style>
	.field {
		display: grid;
		gap: 0.375rem;
		color: var(--ink-3);
		font-size: 0.8125rem;
	}

	input {
		min-width: 0;
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--line);
		border-radius: 0.5rem;
		background-color: var(--bg);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.9375rem;
	}

	.full {
		margin-top: 0.75rem;
		color: var(--ink);
		font-size: 1.25rem;
		font-weight: 500;
		font-variant-numeric: tabular-nums;
	}

	.compact {
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.75rem;
	}
</style>

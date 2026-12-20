<script lang="ts">
	const LENGTH = 6;

	let digits = $state<string[]>(Array.from({ length: LENGTH }, () => ''));
	let boxes: HTMLInputElement[] = [];
	const complete = $derived(digits.every(Boolean));

	function fill(from: number, text: string) {
		const incoming = text
			.replace(/\D/g, '')
			.slice(0, LENGTH - from)
			.split('');
		incoming.forEach((digit, offset) => (digits[from + offset] = digit));
		boxes[Math.min(from + incoming.length, LENGTH - 1)]?.focus();
	}

	function handleInput(index: number, event: Event & { currentTarget: HTMLInputElement }) {
		const value = event.currentTarget.value;
		digits[index] = '';
		fill(index, value);
	}

	function handleKeydown(index: number, event: KeyboardEvent) {
		if (event.key === 'Backspace' && !digits[index] && index > 0) {
			digits[index - 1] = '';
			boxes[index - 1]?.focus();
			event.preventDefault();
		}
		if (event.key === 'ArrowLeft') boxes[index - 1]?.focus();
		if (event.key === 'ArrowRight') boxes[index + 1]?.focus();
	}

	function handlePaste(index: number, event: ClipboardEvent) {
		event.preventDefault();
		fill(index, event.clipboardData?.getData('text') ?? '');
	}
</script>

<fieldset>
	<legend>Enter any 6 digits, or paste them</legend>
	<div class={['boxes', { complete }]}>
		{#each digits as digit, index (index)}
			<input
				bind:this={boxes[index]}
				value={digit}
				inputmode="numeric"
				autocomplete={index === 0 ? 'one-time-code' : 'off'}
				maxlength={LENGTH}
				aria-label="Digit {index + 1} of {LENGTH}"
				oninput={(event) => handleInput(index, event)}
				onkeydown={(event) => handleKeydown(index, event)}
				onpaste={(event) => handlePaste(index, event)}
			/>
		{/each}
	</div>
	<p class="state" aria-live="polite">{complete ? 'Code complete' : ' '}</p>
</fieldset>

<style>
	fieldset {
		border: 0;
		padding: 0;
		margin: 0;
	}

	legend {
		margin-bottom: 0.5rem;
		color: var(--ink-3);
		font-size: 0.8125rem;
	}

	.boxes {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 2.5rem));
		gap: 0.375rem;
	}

	input {
		aspect-ratio: 4 / 5;
		border: 1px solid var(--line);
		border-radius: 0.5rem;
		background-color: var(--bg);
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 1.125rem;
		text-align: center;
		transition: border-color 200ms ease;
	}

	input:focus {
		border-color: var(--ink-3);
		outline: none;
	}

	.complete input {
		border-color: var(--green);
	}

	.state {
		min-height: 1.25rem;
		margin-top: 0.5rem;
		color: var(--green);
		font-size: 0.8125rem;
	}
</style>

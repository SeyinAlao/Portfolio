<script lang="ts">
	import type { FullAutoFill } from 'svelte/elements';

	interface Props {
		id: string;
		name: string;
		label: string;
		value: string;
		maxlength: number;
		multiline?: boolean;
		optional?: boolean;
		autocomplete?: FullAutoFill;
		countdownFrom?: number;
		error?: string;
	}

	let {
		id,
		name,
		label,
		value = $bindable(),
		maxlength,
		multiline = false,
		optional = false,
		autocomplete = 'off',
		countdownFrom,
		error
	}: Props = $props();

	const errorId = $derived(`${id}-error`);
	const remaining = $derived(maxlength - value.length);
	const showCount = $derived(countdownFrom !== undefined && remaining <= countdownFrom);
</script>

<div class="field" class:invalid={error}>
	<div class="head">
		<label for={id}>
			{label}{#if optional}<span class="optional">optional</span>{/if}
		</label>
		{#if showCount}<span class="count">{remaining}</span>{/if}
	</div>

	{#if multiline}
		<textarea
			{id}
			{name}
			{maxlength}
			rows="2"
			required={!optional}
			bind:value
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={error ? errorId : undefined}
		></textarea>
	{:else}
		<input
			{id}
			{name}
			{maxlength}
			{autocomplete}
			type="text"
			required={!optional}
			bind:value
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={error ? errorId : undefined}
		/>
	{/if}

	{#if error}<p id={errorId} class="error">{error}</p>{/if}
</div>

<style>
	.field {
		display: grid;
		gap: 0.25rem;
	}

	.head {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.optional {
		margin-left: 0.5rem;
		color: var(--ink-4);
		letter-spacing: 0.04em;
		text-transform: none;
	}

	.count {
		font-variant-numeric: tabular-nums;
	}

	input,
	textarea {
		width: 100%;
		padding: 0.5rem 0 0.625rem;
		border: 0;
		border-bottom: 1px solid var(--line);
		border-radius: 0;
		background: transparent;
		color: var(--ink);
		font-family: var(--font-sans);
		font-size: 1rem;
		line-height: 1.5;
		outline: none;
		transition: border-color 200ms ease;
	}

	textarea {
		min-height: calc(2lh + 1.125rem);
		resize: none;
		field-sizing: content;
	}

	input:focus-visible,
	textarea:focus-visible {
		border-bottom-color: var(--ink);
	}

	.invalid input,
	.invalid textarea {
		border-bottom-color: var(--error);
	}

	.error {
		font-size: 0.8125rem;
		line-height: 1.4;
		color: var(--error);
	}
</style>

<script lang="ts">
	import type { HTMLInputTypeAttribute, FullAutoFill } from 'svelte/elements';

	interface Props {
		id: string;
		name: string;
		label: string;
		value: string;
		type?: HTMLInputTypeAttribute | 'textarea';
		autocomplete?: FullAutoFill;
		placeholder?: string;
		required?: boolean;
		maxlength?: number;
		error?: string;
	}

	let {
		id,
		name,
		label,
		value = $bindable(),
		type = 'text',
		autocomplete,
		placeholder,
		required = false,
		maxlength,
		error
	}: Props = $props();

	const errorId = $derived(`${id}-error`);
</script>

<div class="field" class:invalid={error}>
	<label for={id} class="label">
		{label}
		{#if !required}<span class="optional">(optional)</span>{/if}
	</label>

	{#if type === 'textarea'}
		<textarea
			{id}
			{name}
			{placeholder}
			{required}
			{maxlength}
			rows="5"
			bind:value
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={error ? errorId : undefined}
		></textarea>
	{:else}
		<input
			{id}
			{name}
			{type}
			{autocomplete}
			{placeholder}
			{required}
			{maxlength}
			bind:value
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={error ? errorId : undefined}
		/>
	{/if}

	{#if error}
		<p id={errorId} class="error">{error}</p>
	{/if}
</div>

<style>
	.field {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.label,
	.optional {
		font-family: var(--font-mono);
		font-size: 0.625rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--ink-3);
	}

	.label {
		font-weight: 700;
	}

	.optional {
		margin-left: 0.35rem;
		font-weight: 400;
	}

	input,
	textarea {
		width: 100%;
		padding: 0.875rem 1rem;
		border: 0;
		border-bottom: 2px solid color-mix(in srgb, var(--ink) 30%, transparent);
		border-radius: 0.25rem 0.25rem 0 0;
		background-color: color-mix(in srgb, var(--ink) 4%, transparent);
		color: var(--ink);
		font-family: var(--font-sans);
		font-size: 0.9375rem;
		line-height: 1.5;
		outline: none;
		transition: border-color var(--duration-fast) var(--ease-out);
	}

	textarea {
		resize: vertical;
		min-height: 8rem;
	}

	input::placeholder,
	textarea::placeholder {
		color: color-mix(in srgb, var(--ink) 40%, transparent);
	}

	input:focus-visible,
	textarea:focus-visible {
		border-bottom-color: var(--green);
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

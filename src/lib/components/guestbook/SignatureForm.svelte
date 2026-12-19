<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { submitSignature } from '$lib/guestbook/client';
	import { GUESTBOOK_LIMITS } from '$lib/guestbook/limits';
	import {
		GUESTBOOK_FIELDS,
		type GuestbookEntry,
		type GuestbookFieldErrors,
		type SignatureErrorCode
	} from '$lib/guestbook/types';
	import LedgerField from './LedgerField.svelte';

	type Status = 'idle' | 'submitting' | 'signed' | Exclude<SignatureErrorCode, 'invalid'>;

	let { onsigned }: { onsigned: (entry: GuestbookEntry) => void } = $props();

	const STATUS_TEXT: Partial<Record<Status, string>> = {
		signed: 'Thank you for signing.',
		rate_limited: 'You’ve signed a few times already. Give it a little while.',
		closed: 'The book is closed for now.',
		bad_request: 'Your note didn’t go through. Please try again in a moment.',
		unavailable: 'Your note didn’t go through. Please try again in a moment.'
	};

	const emptyValues = () => ({ name: '', from: '', note: '' });

	let form: HTMLFormElement;
	let values = $state(emptyValues());
	let website = $state('');
	let status = $state<Status>('idle');
	let fieldErrors = $state<GuestbookFieldErrors>({});
	let startedAt = 0;

	onMount(() => {
		startedAt = Date.now();
	});

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (status === 'submitting') return;

		const { parseSignatureFields } = await import('$lib/guestbook/schema');
		const parsed = parseSignatureFields(values);
		if (!parsed.success) return showFieldErrors(parsed.fieldErrors);

		fieldErrors = {};
		status = 'submitting';
		const response = await submitSignature({ ...parsed.data, website, startedAt });

		if (response.ok) {
			values = emptyValues();
			status = 'signed';
			onsigned(response.entry);
		} else if (response.error === 'invalid') {
			await showFieldErrors(response.fieldErrors);
		} else {
			status = response.error;
		}
	}

	async function showFieldErrors(errors: GuestbookFieldErrors) {
		fieldErrors = errors;
		status = 'idle';
		await tick();
		const first = GUESTBOOK_FIELDS.find((field) => errors[field]);
		if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
	}
</script>

<form bind:this={form} novalidate onsubmit={handleSubmit}>
	<div class="fields">
		<LedgerField
			id="guestbook-name"
			name="name"
			label="Name"
			autocomplete="given-name"
			maxlength={GUESTBOOK_LIMITS.nameMax}
			bind:value={values.name}
			error={fieldErrors.name}
		/>
		<LedgerField
			id="guestbook-from"
			name="from"
			label="From"
			optional
			maxlength={GUESTBOOK_LIMITS.fromMax}
			bind:value={values.from}
			error={fieldErrors.from}
		/>
		<div class="wide">
			<LedgerField
				id="guestbook-note"
				name="note"
				label="Note"
				multiline
				maxlength={GUESTBOOK_LIMITS.noteMax}
				countdownFrom={GUESTBOOK_LIMITS.noteCountdownFrom}
				bind:value={values.note}
				error={fieldErrors.note}
			/>
		</div>
	</div>

	<div class="honeypot" aria-hidden="true">
		<label for="guestbook-website">Website</label>
		<input
			id="guestbook-website"
			name="website"
			type="text"
			tabindex="-1"
			autocomplete="off"
			bind:value={website}
		/>
	</div>

	<div class="actions">
		<button type="submit" aria-disabled={status === 'submitting'}>
			{status === 'submitting' ? 'Signing…' : 'Sign the book'}
		</button>
		<p class="status" role="status" aria-live="polite">{STATUS_TEXT[status] ?? ''}</p>
	</div>
</form>

<style>
	form {
		display: grid;
		gap: 1.5rem;
	}

	.fields {
		display: grid;
		gap: 1.25rem 1.5rem;
	}

	@media (min-width: 36rem) {
		.fields {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.wide {
			grid-column: 1 / -1;
		}
	}

	.honeypot {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.25rem;
	}

	button {
		padding: 0.625rem 1.125rem;
		border: 1px solid var(--ink-4);
		border-radius: 999px;
		color: var(--ink);
		font-size: 0.875rem;
		font-weight: 500;
		cursor: pointer;
		transition:
			border-color 200ms ease,
			background-color 200ms ease,
			scale 100ms var(--ease-out);
	}

	button:active:not([aria-disabled='true']) {
		scale: 0.97;
	}

	button[aria-disabled='true'] {
		cursor: progress;
		opacity: 0.6;
	}

	@media (hover: hover) and (pointer: fine) {
		button:hover:not([aria-disabled='true']) {
			border-color: var(--ink);
		}
	}

	.status {
		color: var(--ink-2);
		font-size: 0.875rem;
		line-height: 1.5;
	}
</style>

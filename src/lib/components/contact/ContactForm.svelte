<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { submitContact } from '$lib/contact/client';
	import { CONTACT_LIMITS } from '$lib/contact/limits';
	import {
		CONTACT_FALLBACK_EMAIL,
		type ContactField,
		type ContactFieldErrors
	} from '$lib/contact/types';
	import FormField from './FormField.svelte';

	type Status = 'idle' | 'submitting' | 'success' | 'error';

	const FIELD_ORDER: readonly ContactField[] = ['name', 'email', 'message'];
	const emptyValues = () => ({ name: '', email: '', message: '' });

	let form: HTMLFormElement;
	let values = $state(emptyValues());
	let company = $state('');
	let status = $state<Status>('idle');
	let fieldErrors = $state<ContactFieldErrors>({});
	let startedAt = 0;

	onMount(() => {
		startedAt = Date.now();
	});

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (status === 'submitting') return;

		const { parseContactFields } = await import('$lib/contact/schema');
		const parsed = parseContactFields(values);
		if (!parsed.success) return showFieldErrors(parsed.fieldErrors);

		fieldErrors = {};
		status = 'submitting';
		const response = await submitContact({ ...parsed.data, company, startedAt });

		if (response.ok) {
			values = emptyValues();
			status = 'success';
		} else if (response.error === 'invalid') {
			await showFieldErrors(response.fieldErrors);
		} else {
			status = 'error';
		}
	}

	async function showFieldErrors(errors: ContactFieldErrors) {
		fieldErrors = errors;
		status = 'idle';
		await tick();
		const first = FIELD_ORDER.find((field) => errors[field]);
		if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
	}
</script>

<form bind:this={form} class="form" novalidate onsubmit={handleSubmit}>
	<div class="fields">
		<FormField
			id="contact-name"
			name="name"
			label="Your name"
			autocomplete="name"
			maxlength={CONTACT_LIMITS.nameMax}
			bind:value={values.name}
			error={fieldErrors.name}
		/>
		<FormField
			id="contact-email"
			name="email"
			type="email"
			label="Your email"
			autocomplete="email"
			placeholder="name@example.com"
			maxlength={CONTACT_LIMITS.emailMax}
			required
			bind:value={values.email}
			error={fieldErrors.email}
		/>
		<FormField
			id="contact-message"
			name="message"
			type="textarea"
			label="Message"
			placeholder="What are you building, and how can I help?"
			maxlength={CONTACT_LIMITS.messageMax}
			required
			bind:value={values.message}
			error={fieldErrors.message}
		/>
	</div>

	<div class="honeypot" aria-hidden="true">
		<label for="contact-company">Company</label>
		<input
			id="contact-company"
			name="company"
			type="text"
			tabindex="-1"
			autocomplete="off"
			bind:value={company}
		/>
	</div>

	<div class="actions">
		<button type="submit" class="submit" aria-disabled={status === 'submitting'}>
			{status === 'submitting' ? 'Sending…' : 'Send message'}
		</button>

		<p class="status" role="status" aria-live="polite">
			{#if status === 'submitting'}
				Sending your message.
			{:else if status === 'success'}
				Thank you. Your message is on its way and I'll reply by email.
			{:else if status === 'error'}
				Your message couldn't be sent. Please email me directly at
				<a href="mailto:{CONTACT_FALLBACK_EMAIL}" rel="external">{CONTACT_FALLBACK_EMAIL}</a>.
			{/if}
		</p>
	</div>
</form>

<style>
	.form {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.fields {
		display: flex;
		flex-direction: column;
		gap: 1.75rem;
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
		flex-direction: column;
		align-items: flex-start;
		gap: 1rem;
	}

	.submit {
		padding: 1.125rem 2.5rem;
		background-color: var(--ink);
		color: var(--bg);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		cursor: pointer;
		transition:
			background-color var(--duration-fast) var(--ease-out),
			transform var(--duration-press) var(--ease-out);
	}

	.submit:active:not([aria-disabled='true']) {
		transform: scale(0.97);
	}

	.submit[aria-disabled='true'] {
		cursor: progress;
		opacity: 0.7;
	}

	@media (hover: hover) and (pointer: fine) {
		.submit:hover:not([aria-disabled='true']) {
			background-color: var(--green);
		}
	}

	.status {
		min-height: 1.5em;
		max-width: 32rem;
		font-size: 0.875rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	.status a {
		color: var(--ink);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
</style>

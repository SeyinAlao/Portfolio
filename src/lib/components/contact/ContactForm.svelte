<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { PUBLIC_TURNSTILE_SITE_KEY } from '$env/static/public';
	import { mountChallenge, type Challenge } from '$lib/contact/challenge';
	import { submitContact } from '$lib/contact/client';
	import { CONTACT_LIMITS } from '$lib/contact/limits';
	import type { ContactFields } from '$lib/contact/schema';
	import {
		CONTACT_FIELDS,
		type ContactFieldErrors,
		type ContactResponse
	} from '$lib/contact/types';
	import { profile } from '$lib/data/profile';
	import { nearView } from '$lib/utils/near-view';
	import FormField from './FormField.svelte';

	type Status = 'idle' | 'submitting' | 'success' | 'error';

	const emptyValues = () => ({ name: '', email: '', message: '' });

	let form: HTMLFormElement;
	let challengeHost: HTMLDivElement;
	let challenge: Promise<Challenge> | undefined;
	let values = $state(emptyValues());
	let company = $state('');
	let status = $state<Status>('idle');
	let fieldErrors = $state<ContactFieldErrors>({});
	let startedAt = 0;

	onMount(() => {
		startedAt = Date.now();
		return () => void challenge?.then((widget) => widget.destroy()).catch(() => {});
	});

	function ensureChallenge(): Promise<Challenge> {
		challenge ??= mountChallenge(challengeHost, PUBLIC_TURNSTILE_SITE_KEY).catch((error) => {
			challenge = undefined;
			throw error;
		});
		return challenge;
	}

	async function send(fields: ContactFields): Promise<ContactResponse> {
		try {
			const widget = await ensureChallenge();
			const challengeToken = await widget.token();
			const response = await submitContact({ ...fields, company, startedAt, challengeToken });
			widget.reset();
			return response;
		} catch {
			return { ok: false, error: 'challenge_failed' };
		}
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (status === 'submitting') return;

		const { parseContactFields } = await import('$lib/contact/schema');
		const parsed = parseContactFields(values);
		if (!parsed.success) return showFieldErrors(parsed.fieldErrors);

		fieldErrors = {};
		status = 'submitting';
		const response = await send(parsed.data);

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
		const first = CONTACT_FIELDS.find((field) => errors[field]);
		if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
	}
</script>

<form
	bind:this={form}
	class="form"
	novalidate
	onsubmit={handleSubmit}
	{@attach nearView(() => void ensureChallenge().catch(() => {}))}
>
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

	<div bind:this={challengeHost} class="challenge"></div>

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
				<a href="mailto:{profile.email}" rel="external">{profile.email}</a>.
			{/if}
		</p>
	</div>
</form>

<style>
	.form {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.fields {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.honeypot {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.challenge:empty {
		display: none;
	}

	.actions {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1rem;
	}

	.submit {
		padding: 0.75rem 1.25rem;
		border-radius: 999px;
		background-color: var(--ink);
		color: var(--bg);
		font-size: 0.875rem;
		font-weight: 500;
		cursor: pointer;
		transition:
			opacity 200ms ease,
			scale 100ms var(--ease-out);
	}

	.submit:active:not([aria-disabled='true']) {
		scale: 0.97;
	}

	.submit[aria-disabled='true'] {
		cursor: progress;
		opacity: 0.6;
	}

	@media (hover: hover) and (pointer: fine) {
		.submit:hover:not([aria-disabled='true']) {
			opacity: 0.85;
		}
	}

	.status {
		min-height: 1.5em;
		max-width: 32rem;
		font-size: 0.875rem;
		line-height: 1.5;
		color: var(--ink-2);
	}

	.status a {
		color: var(--ink);
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
</style>

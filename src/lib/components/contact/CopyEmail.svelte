<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { copyText } from '$lib/utils/clipboard';

	const RESET_MS = 1600;

	let copied = $state(false);
	let resetTimer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		if (!(await copyText(profile.email))) return;
		copied = true;
		clearTimeout(resetTimer);
		resetTimer = setTimeout(() => (copied = false), RESET_MS);
	}
</script>

<span class="copy-email">
	<a href="mailto:{profile.email}">{profile.email}</a>
	<button type="button" onclick={copy}>
		<span class={['label', { hidden: copied }]}>Copy</span>
		<span class={['label', { hidden: !copied }]} aria-live="polite">
			{#if copied}Copied{/if}
		</span>
	</button>
</span>

<style>
	.copy-email {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.5rem 1rem;
	}

	a {
		color: var(--ink);
		font-size: 1.0625rem;
		font-weight: 500;
		overflow-wrap: anywhere;
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-underline-offset: 0.25em;
	}

	button {
		display: inline-grid;
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		transition:
			color 200ms ease,
			scale 100ms var(--ease-out);
	}

	button:active {
		scale: 0.97;
	}

	.label {
		grid-area: 1 / 1;
		transition:
			opacity 200ms var(--ease-out),
			filter 200ms var(--ease-out);
	}

	.hidden {
		opacity: 0;
		filter: blur(2px);
	}

	@media (hover: hover) and (pointer: fine) {
		button:hover {
			color: var(--ink);
		}

		a:hover {
			text-decoration-color: currentColor;
		}
	}
</style>

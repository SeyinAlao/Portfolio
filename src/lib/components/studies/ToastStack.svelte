<script lang="ts">
	interface Toast {
		id: number;
		message: string;
	}

	const MESSAGES = [
		'Listing copied to clipboard',
		'Draft saved',
		'Message delivered',
		'Query exported as SQL'
	];
	const LIFETIME_MS = 4000;
	const MAX_VISIBLE = 3;

	let toasts = $state<Toast[]>([]);
	let nextId = 0;

	function notify() {
		const id = nextId++;
		toasts = [{ id, message: MESSAGES[id % MESSAGES.length] }, ...toasts].slice(0, MAX_VISIBLE);
		setTimeout(() => (toasts = toasts.filter((toast) => toast.id !== id)), LIFETIME_MS);
	}
</script>

<button type="button" class="trigger" onclick={notify}>Show a toast</button>

<ol class="stack" aria-live="polite">
	{#each toasts as toast, index (toast.id)}
		<li style="--index: {index}">{toast.message}</li>
	{/each}
</ol>

<style>
	.trigger {
		padding: 0.5rem 0.875rem;
		border-radius: 999px;
		background-color: var(--ink);
		color: var(--bg);
		font-size: 0.8125rem;
		font-weight: 500;
		transition: scale 100ms var(--ease-out);
	}

	.trigger:active {
		scale: 0.97;
	}

	.stack {
		position: relative;
		height: 4.5rem;
		margin-top: 1rem;
	}

	li {
		position: absolute;
		inset: auto 0 0;
		padding: 0.625rem 0.875rem;
		border-radius: 0.625rem;
		background-color: var(--paper);
		box-shadow:
			0 0 0 1px var(--line),
			0 6px 16px -10px rgb(0 0 0 / 0.3);
		color: var(--ink);
		font-size: 0.8125rem;
		translate: 0 calc(var(--index) * -0.625rem);
		scale: calc(1 - var(--index) * 0.05);
		opacity: calc(1 - var(--index) * 0.25);
		z-index: calc(10 - var(--index));
		transition:
			translate 300ms var(--ease-out),
			scale 300ms var(--ease-out),
			opacity 300ms var(--ease-out);
	}

	@starting-style {
		li {
			translate: 0 100%;
			opacity: 0;
		}
	}
</style>

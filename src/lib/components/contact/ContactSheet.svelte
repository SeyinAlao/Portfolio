<script lang="ts">
	import ContactForm from './ContactForm.svelte';

	let dialog: HTMLDialogElement;

	export function open(): void {
		dialog.showModal();
	}

	function closeOnBackdrop(event: MouseEvent) {
		if (event.target === dialog) dialog.close();
	}
</script>

<dialog bind:this={dialog} aria-labelledby="contact-sheet-title" onclick={closeOnBackdrop}>
	<div class="sheet">
		<header>
			<h2 id="contact-sheet-title">Write to me</h2>
			<button type="button" onclick={() => dialog.close()}>Close</button>
		</header>
		<ContactForm />
	</div>
</dialog>

<style>
	dialog {
		inset: auto 0 0;
		width: 100%;
		max-width: none;
		max-height: 92dvh;
		margin: 0;
		padding: 0;
		border: 0;
		border-radius: 1rem 1rem 0 0;
		background-color: var(--bg);
		color: var(--ink);
		translate: 0 100%;
		transition:
			translate 400ms var(--ease-drawer),
			overlay 400ms allow-discrete,
			display 400ms allow-discrete;
	}

	dialog[open] {
		translate: 0 0;
	}

	@starting-style {
		dialog[open] {
			translate: 0 100%;
		}
	}

	@media (min-width: 48rem) {
		dialog {
			inset: 0;
			width: min(100% - 3rem, 32rem);
			margin: auto;
			border-radius: 1rem;
			translate: none;
			opacity: 0;
			scale: 0.96;
			transition:
				opacity 200ms var(--ease-out),
				scale 200ms var(--ease-out),
				overlay 200ms allow-discrete,
				display 200ms allow-discrete;
		}

		dialog[open] {
			translate: none;
			opacity: 1;
			scale: 1;
		}

		@starting-style {
			dialog[open] {
				translate: none;
				opacity: 0;
				scale: 0.96;
			}
		}
	}

	dialog::backdrop {
		background-color: rgb(0 0 0 / 0);
		transition:
			background-color 300ms ease,
			overlay 300ms allow-discrete,
			display 300ms allow-discrete;
	}

	dialog[open]::backdrop {
		background-color: rgb(0 0 0 / 0.4);
	}

	@starting-style {
		dialog[open]::backdrop {
			background-color: rgb(0 0 0 / 0);
		}
	}

	.sheet {
		padding: 1.5rem 1.5rem 2rem;
	}

	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.5rem;
	}

	h2 {
		font-size: 1rem;
		font-weight: 500;
	}

	header button {
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}
</style>

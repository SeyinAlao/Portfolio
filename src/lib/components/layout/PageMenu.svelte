<script lang="ts">
	import { asset } from '$app/paths';
	import { SOURCE_URL } from '$lib/config/site';
	import { profile } from '$lib/data/profile';
	import { MEDIA } from '$lib/motion/tokens';
	import { activeSection } from '$lib/navigation/active-section.svelte';
	import { sectionLinks } from '$lib/navigation/sections';
	import type { ThemePreference } from '$lib/theme/theme';
	import { theme } from '$lib/theme/theme.svelte';
	import { copyText } from '$lib/utils/clipboard';
	import type { Attachment } from 'svelte/attachments';

	interface Point {
		x: number;
		y: number;
	}

	const EDGE_GAP = 8;
	const COPIED_CLOSE_MS = 700;
	const NATIVE_TARGETS = 'a[href], input, textarea, select, [contenteditable="true"], video';
	const themeOptions: readonly { value: ThemePreference; label: string }[] = [
		{ value: 'light', label: 'Light' },
		{ value: 'dark', label: 'Dark' },
		{ value: 'system', label: 'System' }
	];

	let point = $state<Point | null>(null);
	let emailCopied = $state(false);
	let returnFocus: HTMLElement | null = null;
	let hadSelection = false;

	const hasSelection = () => Boolean(window.getSelection()?.toString());

	function wantsNativeMenu(event: MouseEvent, keyboard: boolean): boolean {
		if (event.shiftKey || !window.matchMedia(MEDIA.finePointer).matches) return true;
		if (event.target instanceof Element && event.target.closest(NATIVE_TARGETS)) return true;
		return keyboard ? hasSelection() : hadSelection;
	}

	function open(event: MouseEvent) {
		const keyboard = event.clientX === 0 && event.clientY === 0;
		if (wantsNativeMenu(event, keyboard)) return;
		event.preventDefault();
		window.getSelection()?.removeAllRanges();

		const anchor = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const rect = keyboard ? anchor?.getBoundingClientRect() : undefined;

		returnFocus = anchor;
		emailCopied = false;
		point = rect ? { x: rect.left, y: rect.bottom } : { x: event.clientX, y: event.clientY };
	}

	function close({ restoreFocus = false } = {}) {
		if (!point) return;
		point = null;
		if (restoreFocus) returnFocus?.focus();
	}

	const place: Attachment<HTMLElement> = (menu) => {
		if (!point) return;
		const { width, height } = menu.getBoundingClientRect();
		const flipX = point.x + width + EDGE_GAP > innerWidth;
		const flipY = point.y + height + EDGE_GAP > innerHeight;
		const clamp = (value: number, size: number, limit: number) =>
			Math.min(Math.max(EDGE_GAP, value), limit - size - EDGE_GAP);

		menu.style.left = `${clamp(flipX ? point.x - width : point.x, width, innerWidth)}px`;
		menu.style.top = `${clamp(flipY ? point.y - height : point.y, height, innerHeight)}px`;
		menu.style.transformOrigin = `${flipY ? 'bottom' : 'top'} ${flipX ? 'right' : 'left'}`;
		items(menu)[0]?.focus();
	};

	function items(menu: HTMLElement): HTMLElement[] {
		return [...menu.querySelectorAll<HTMLElement>('[role^="menuitem"]')];
	}

	function navigate(event: KeyboardEvent & { currentTarget: HTMLElement }) {
		const list = items(event.currentTarget);
		const current = list.indexOf(document.activeElement as HTMLElement);
		const move = (index: number) => list.at(index % list.length)?.focus();

		switch (event.key) {
			case 'ArrowDown':
				move(current + 1);
				break;
			case 'ArrowUp':
				move(current - 1);
				break;
			case 'Home':
				move(0);
				break;
			case 'End':
				move(-1);
				break;
			case 'Escape':
				close({ restoreFocus: true });
				break;
			case 'Tab':
				close();
				return;
			default:
				return;
		}
		event.preventDefault();
	}

	function handlePointerDown(event: PointerEvent) {
		hadSelection = hasSelection();
		if (event.target instanceof Element && event.target.closest('.page-menu')) return;
		close();
	}

	async function copyEmail() {
		if (!(await copyText(profile.email))) return;
		emailCopied = true;
		setTimeout(() => close({ restoreFocus: true }), COPIED_CLOSE_MS);
	}
</script>

<svelte:window oncontextmenu={open} onresize={() => close()} onblur={() => close()} />
<svelte:document onpointerdown={handlePointerDown} onscroll={() => close()} />

{#if point}
	<div
		class="page-menu"
		role="menu"
		aria-label="Page menu"
		tabindex="-1"
		onkeydown={navigate}
		{@attach place}
	>
		<p class="heading">
			<span>{profile.displayName}</span>
			<span>Gallery map</span>
		</p>

		<div role="group" aria-label="Rooms">
			<a
				role="menuitem"
				class="item"
				href="#top"
				onclick={() => close()}
				onpointermove={(event) => event.currentTarget.focus()}
			>
				Entrance
				{#if activeSection.id === null}<span class="here">Here</span>{/if}
			</a>
			{#each sectionLinks as link (link.id)}
				<a
					role="menuitem"
					class="item"
					href="#{link.id}"
					onclick={() => close()}
					onpointermove={(event) => event.currentTarget.focus()}
				>
					{link.label}
					{#if activeSection.id === link.id}<span class="here">Here</span>{/if}
				</a>
			{/each}
		</div>

		<div class="separator" role="separator"></div>

		<div role="group" aria-label="Theme" class="themes">
			{#each themeOptions as option (option.value)}
				<button
					type="button"
					role="menuitemradio"
					class="theme"
					aria-checked={theme.preference === option.value}
					onclick={(event) => theme.set(option.value, event.currentTarget)}
					onpointermove={(event) => event.currentTarget.focus()}
				>
					{option.label}
				</button>
			{/each}
		</div>

		<div class="separator" role="separator"></div>

		<button
			type="button"
			role="menuitem"
			class="item"
			onclick={copyEmail}
			onpointermove={(event) => event.currentTarget.focus()}
		>
			{emailCopied ? 'Email copied' : 'Copy email'}
		</button>
		<a
			role="menuitem"
			class="item"
			href={asset(profile.cv.file)}
			download
			onclick={() => close()}
			onpointermove={(event) => event.currentTarget.focus()}
		>
			Download CV
		</a>
		<a
			role="menuitem"
			class="item"
			href={SOURCE_URL}
			target="_blank"
			rel="external noopener noreferrer"
			onclick={() => close()}
			onpointermove={(event) => event.currentTarget.focus()}
		>
			View source <span aria-hidden="true">↗</span>
		</a>

		<p class="hint">Shift + right-click for the browser's menu</p>
	</div>
{/if}

<style>
	.page-menu {
		position: fixed;
		z-index: 300;
		width: 15rem;
		padding: 0.375rem;
		border-radius: 0.75rem;
		background-color: color-mix(in srgb, var(--paper) 94%, transparent);
		backdrop-filter: blur(16px);
		box-shadow:
			0 0 0 1px var(--line),
			0 16px 40px -12px rgb(20 14 8 / 0.3);
		font-size: 0.875rem;
		transition:
			opacity 150ms ease-out,
			scale 150ms var(--ease-out);
	}

	@starting-style {
		.page-menu {
			opacity: 0;
			scale: 0.96;
		}
	}

	.page-menu:focus {
		outline: none;
	}

	.heading {
		display: flex;
		justify-content: space-between;
		padding: 0.375rem 0.625rem 0.5rem;
		color: var(--ink);
		font-weight: 500;
	}

	.heading span + span {
		color: var(--ink-4);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		font-weight: 400;
	}

	.item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		padding: 0.4375rem 0.625rem;
		border-radius: 0.5rem;
		color: var(--ink-2);
		text-align: left;
	}

	.item:focus,
	.theme:focus {
		outline: none;
		background-color: var(--surface);
		color: var(--ink);
	}

	.here {
		color: var(--green);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
	}

	.separator {
		height: 1px;
		margin: 0.375rem 0.625rem;
		background-color: var(--line);
	}

	.themes {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.25rem;
	}

	.theme {
		padding: 0.4375rem 0;
		border-radius: 0.5rem;
		color: var(--ink-3);
		font-size: 0.8125rem;
	}

	.theme[aria-checked='true'] {
		box-shadow: inset 0 0 0 1px var(--line);
		color: var(--ink);
	}

	.hint {
		margin-top: 0.375rem;
		padding: 0.5rem 0.625rem 0.25rem;
		border-top: 1px solid var(--line);
		color: var(--ink-4);
		font-size: 0.75rem;
	}
</style>

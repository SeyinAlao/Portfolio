<script lang="ts">
	const links = [
		{ id: 'projects', label: 'Work' },
		{ id: 'about', label: 'About' },
		{ id: 'contact', label: 'Contact' }
	] as const;

	let isDark = $state(false);
	let menuOpen = $state(false);
	let nav: HTMLElement;
	let menuButton: HTMLButtonElement;

	function toggleTheme() {
		isDark = !isDark;
		document.documentElement.classList.toggle('dark', isDark);
	}

	function closeMenu({ restoreFocus = false } = {}) {
		menuOpen = false;
		if (restoreFocus) menuButton.focus();
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (menuOpen && event.key === 'Escape') closeMenu({ restoreFocus: true });
	}

	function handleWindowPointerdown(event: PointerEvent) {
		if (menuOpen && !nav.contains(event.target as Node)) closeMenu();
	}

	function handleFocusout(event: FocusEvent) {
		if (menuOpen && !nav.contains(event.relatedTarget as Node | null)) closeMenu();
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} onpointerdown={handleWindowPointerdown} />

<nav
	bind:this={nav}
	aria-label="Main"
	onfocusout={handleFocusout}
	class="pointer-events-none fixed top-0 z-[100] flex w-full items-center justify-between gap-4 bg-linear-to-b from-(--bg) from-55% to-transparent p-6 pb-10 *:pointer-events-auto md:px-[52px]"
>
	<div class="font-mono text-[10px] uppercase">A.O - Alao Oluwaseyin</div>

	<div class="relative flex items-center gap-3 md:gap-8">
		<button
			onclick={toggleTheme}
			aria-pressed={isDark}
			class="group relative overflow-hidden border border-[var(--line)] px-4 py-2 font-mono text-[9px] tracking-[0.2em] uppercase transition-[border-color,scale] duration-200 ease-out hover:border-ink active:scale-[0.97]"
		>
			<span class="relative z-10 transition-colors duration-200 ease-out group-hover:text-(--bg)"
				>Dark mode <span aria-hidden="true">{isDark ? '●' : '○'}</span></span
			>
			<div
				class="absolute inset-0 translate-y-full bg-ink transition-transform duration-200 ease-out group-hover:translate-y-0"
			></div>
		</button>

		<button
			bind:this={menuButton}
			type="button"
			aria-expanded={menuOpen}
			aria-controls="site-menu"
			onclick={() => (menuOpen = !menuOpen)}
			class="border border-(--line) px-4 py-2 font-mono text-[9px] tracking-[0.2em] uppercase transition-[border-color,scale] duration-200 ease-out active:scale-[0.97] aria-expanded:border-ink md:hidden"
		>
			Menu <span aria-hidden="true">{menuOpen ? '−' : '+'}</span>
		</button>

		<ul
			id="site-menu"
			class={[
				'absolute top-full right-0 mt-3 min-w-44 border border-(--line) bg-(--bg) py-2 font-mono text-[10px] tracking-widest uppercase shadow-[0_18px_32px_-20px_rgb(40_26_12/0.45)] transition-[opacity,translate,visibility] duration-200 ease-out md:hidden',
				menuOpen ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0'
			]}
		>
			{#each links as link (link.id)}
				<li>
					<a
						href="#{link.id}"
						onclick={() => closeMenu()}
						class="block px-5 py-3.5 text-ink-muted transition-colors hover:text-ink"
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>

		<ul class="hidden gap-8 font-mono text-[9px] tracking-widest text-soft uppercase md:flex">
			{#each links as link (link.id)}
				<li><a href="#{link.id}" class="transition-colors hover:text-ink">{link.label}</a></li>
			{/each}
		</ul>
	</div>
</nav>

<script lang="ts">
	let isDark = $state(false);

	function toggleTheme() {
		isDark = !isDark;
		document.documentElement.classList.toggle('dark', isDark);
	}
</script>

<nav
	class="pointer-events-none fixed top-0 z-[100] flex w-full justify-between bg-linear-to-b from-(--bg) from-55% to-transparent p-6 pb-10 *:pointer-events-auto md:px-[52px]"
>
	<div class="font-mono text-[10px] uppercase">A.O - Alao Oluwaseyin</div>

	<div class="flex items-center gap-8">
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

		<div class="hidden gap-8 font-mono text-[9px] tracking-widest text-soft uppercase md:flex">
			<a href="#projects" class="transition-colors hover:text-ink">Work</a>
			<a href="#about" class="transition-colors hover:text-ink">About</a>
			<a href="#contact" class="transition-colors hover:text-ink">Contact</a>
		</div>
	</div>
</nav>

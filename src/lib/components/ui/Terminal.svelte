<script lang="ts">
	import { tick } from 'svelte';

	interface Line {
		kind: 'input' | 'output';
		text: string;
	}

	let input = $state('');
	let history = $state<Line[]>([
		{ kind: 'output', text: 'Alao Terminal - Type "help" for commands' }
	]);
	let terminalElement: HTMLElement;

	const commands: Record<string, string> = {
		help: 'Available commands: about, skills, socials, clear, whoami',
		about: 'Frontend Engineer based in Lagos. Obsessed with performance and cinematic UI.',
		skills: 'SvelteKit, React, Next.js, TypeScript, TailwindCSS, AI Interface Design, Node.js.',
		socials: 'Twitter: @alao_seyin | GitHub: SeyinAlao',
		whoami: 'A software engineering student blending technical precision with creative culture.'
	};

	async function handleCommand(event: KeyboardEvent) {
		if (event.key !== 'Enter') return;

		const command = input.toLowerCase().trim();
		input = '';

		if (command === 'clear') {
			history = [];
			return;
		}
		if (command === '') return;

		history.push(
			{ kind: 'input', text: command },
			{ kind: 'output', text: commands[command] ?? `Command not found: ${command}` }
		);

		await tick();
		terminalElement.scrollTop = terminalElement.scrollHeight;
	}
</script>

<div
	class="w-full max-w-3xl overflow-hidden rounded-lg border border-white/10 bg-[#0F0F0F] font-mono text-xs shadow-2xl md:text-sm"
>
	<div class="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2">
		<div class="flex gap-1.5" aria-hidden="true">
			<div class="h-2.5 w-2.5 rounded-full bg-red-500/50"></div>
			<div class="h-2.5 w-2.5 rounded-full bg-yellow-500/50"></div>
			<div class="h-2.5 w-2.5 rounded-full bg-green-500/50"></div>
		</div>
		<span class="ml-2 text-[10px] tracking-widest text-white/60 uppercase"
			>alao_terminal - bash</span
		>
	</div>

	<div
		bind:this={terminalElement}
		class="scrollbar-hide flex h-[300px] flex-col gap-2 overflow-y-auto p-6 text-(--terminal-accent)"
	>
		{#each history as line, i (i)}
			<div class="flex gap-2">
				{#if line.kind === 'input'}
					<span class="text-white/60">visitor@alao:~$</span>
					<span class="font-medium text-white">{line.text}</span>
				{:else}
					<span class="leading-relaxed">{line.text}</span>
				{/if}
			</div>
		{/each}

		<div class="flex items-center gap-2">
			<span class="text-white/60">visitor@alao:~$</span>
			<input
				type="text"
				bind:value={input}
				onkeydown={handleCommand}
				aria-label="Terminal command input"
				autocomplete="off"
				class="w-full border-none bg-transparent text-white caret-(--terminal-accent) outline-none"
			/>
		</div>
	</div>
</div>

<style>
	.scrollbar-hide::-webkit-scrollbar {
		display: none;
	}
	.scrollbar-hide {
		-ms-overflow-style: none;
		scrollbar-width: none;
	}
</style>

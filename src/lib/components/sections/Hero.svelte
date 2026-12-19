<script lang="ts">
	import { asset } from '$app/paths';
	import HeroBackdrop from '$lib/components/hero/HeroBackdrop.svelte';
	import HeroFrameLinks from '$lib/components/hero/HeroFrameLinks.svelte';
	import GreasePencil from '$lib/components/ui/GreasePencil.svelte';
	import { HERO_LOOP_ENABLED } from '$lib/config/site';
	import { profile } from '$lib/data/profile';

	const WORD_STEP_MS = 35;
	const WORD_DURATION_MS = 600;
	const REST_OFFSET_MS = 120;

	const { lead, rest, marked } = profile.headline;
	const leadWordCount = lead.split(' ').length;

	type Token =
		| { kind: 'space'; text: string }
		| {
				kind: 'word';
				text: string;
				trailing: string;
				marked: boolean;
				tone: 'lead' | 'rest';
				delay: number;
		  };

	let wordIndex = 0;
	const tokens: Token[] = `${lead} ${rest}`.split(/(\s+)/).map((text) => {
		if (/^\s+$/.test(text)) return { kind: 'space', text };
		const index = wordIndex++;
		const tone = index < leadWordCount ? 'lead' : 'rest';
		const isMarked = tone === 'rest' && text.startsWith(marked);
		return {
			kind: 'word',
			text: isMarked ? marked : text,
			trailing: isMarked ? text.slice(marked.length) : '',
			marked: isMarked,
			tone,
			delay: index * WORD_STEP_MS + (tone === 'rest' ? REST_OFFSET_MS : 0)
		};
	});

	const settledMs = wordIndex * WORD_STEP_MS + REST_OFFSET_MS + WORD_DURATION_MS;
</script>

<section
	id="top"
	class="hero"
	class:staged={HERO_LOOP_ENABLED}
	style="--word-duration: {WORD_DURATION_MS}ms"
>
	<div class="content page-column">
		<p class="eyebrow enter">I'm {profile.displayName}</p>

		<h1>
			{#each tokens as token, index (index)}{#if token.kind === 'space'}{token.text}{:else}<span
						class="word enter {token.tone}"
						style="--delay: {token.delay}ms"
						>{#if token.marked}<GreasePencil delayMs={settledMs}>{token.text}</GreasePencil
							>{token.trailing}{:else}{token.text}{/if}</span
					>{/if}{/each}
		</h1>

		<p class="introduction enter" style="--delay: {settledMs - 300}ms">{profile.introduction}</p>

		<div class="meta enter" style="--delay: {settledMs - 200}ms">
			<a href={asset(profile.cv.file)} download class="cv">
				Download CV <span aria-hidden="true">↓</span>
			</a>
			<p>{profile.location} · {profile.availability}</p>
		</div>
	</div>

	{#if HERO_LOOP_ENABLED}
		<HeroBackdrop />
		<HeroFrameLinks />
	{/if}
</section>

<style>
	.hero {
		position: relative;
		isolation: isolate;
		overflow: clip;
		padding-top: calc(var(--header-height) + 5rem);
	}

	:global(html.dark) .staged {
		--ink: #f6f2ea;
		--ink-2: rgb(246 242 234 / 0.84);
		--ink-3: rgb(246 242 234 / 0.72);
		--ink-4: rgb(246 242 234 / 0.56);
		--line: rgb(246 242 234 / 0.4);
	}

	.staged :global(.hero-viewport) {
		position: absolute;
		inset: 0;
		overflow: hidden;
		container-type: size;
	}

	.staged :global(.hero-stage) {
		--stage-width: max(100cqw, 100cqh * 16 / 9);
		--stage-height: max(100cqh, 100cqw * 9 / 16);
		position: absolute;
		top: calc((100cqh - var(--stage-height)) / 2);
		left: calc((100cqw - var(--stage-width)) * 0.62);
		width: var(--stage-width);
		height: var(--stage-height);
	}

	.staged {
		display: grid;
		align-content: end;
		min-height: 92svh;
		padding-bottom: 14svh;
	}

	.eyebrow {
		margin-bottom: 1rem;
		color: var(--ink-3);
		font-size: 0.9375rem;
	}

	h1 {
		font-size: 1.875rem;
		font-weight: 500;
		line-height: 1.15;
		letter-spacing: -0.02em;
		text-wrap: balance;
	}

	.lead {
		color: var(--ink);
	}

	.rest {
		color: var(--ink-4);
	}

	.word {
		display: inline-block;
	}

	.introduction {
		max-width: 34rem;
		margin-top: 2rem;
		color: var(--ink-2);
		font-size: 1rem;
		line-height: 1.625;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.75rem 2rem;
		margin-top: 2rem;
	}

	.meta p {
		color: var(--ink-3);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.cv {
		color: var(--ink);
		font-size: 0.9375rem;
		font-weight: 500;
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-decoration-thickness: 1px;
		text-underline-offset: 0.3em;
		transition: text-decoration-color 200ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.cv:hover {
			text-decoration-color: currentColor;
		}
	}

	@media (min-width: 48rem) {
		.hero {
			padding-top: calc(var(--header-height) + 8rem);
		}

		.staged {
			min-height: 100svh;
		}

		h1 {
			font-size: 2.5rem;
		}
	}

	:global(html.motion) .enter {
		animation: enter var(--word-duration) var(--ease-out) var(--delay, 0ms) both;
	}

	@keyframes enter {
		from {
			opacity: 0;
			translate: 0 0.35em;
			filter: blur(4px);
		}
	}
</style>

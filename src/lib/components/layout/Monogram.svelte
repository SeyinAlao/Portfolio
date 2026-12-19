<script lang="ts">
	import { resolve } from '$app/paths';
	import { profile } from '$lib/data/profile';

	const initials = profile.displayName
		.split(' ')
		.map((part) => part[0])
		.join('');
</script>

<a href="{resolve('/')}#top" class="monogram" aria-label="{initials}, {profile.displayName}, home">
	<span aria-hidden="true">{initials}</span>
</a>

<style>
	.monogram {
		display: inline-grid;
		place-items: center;
		width: 2.25rem;
		aspect-ratio: 1;
		border: 1px solid var(--ink);
		border-radius: 50%;
		color: var(--ink);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		letter-spacing: 0.04em;
		transition: scale 100ms var(--ease-out);
	}

	.monogram:active {
		scale: 0.97;
	}
</style>

<script lang="ts">
	import { profile } from '$lib/data/profile';
</script>

<p class="availability">
	<span class="dot" aria-hidden="true"></span>
	<span>{profile.availability}</span>
</p>

<style>
	.availability {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
		color: var(--ink-3);
		font-size: 0.8125rem;
		line-height: 1.5;
	}

	.dot {
		flex: none;
		width: 0.375rem;
		aspect-ratio: 1;
		border-radius: 50%;
		background-color: var(--green);
		translate: 0 -0.1em;
	}
</style>

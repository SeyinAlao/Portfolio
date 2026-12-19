<script lang="ts">
	import { asset } from '$app/paths';
	import { profile } from '$lib/data/profile';
</script>

<a class="cv-link" href={asset(profile.cv.file)} download aria-label={profile.cv.label}>
	CV <span aria-hidden="true">↓</span>
</a>

<style>
	.cv-link {
		color: var(--ink);
		font-size: 0.8125rem;
		font-weight: 500;
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-decoration-thickness: 1px;
		text-underline-offset: 0.3em;
		transition: text-decoration-color 200ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.cv-link:hover {
			text-decoration-color: currentColor;
		}
	}
</style>

<div class="grain-container" aria-hidden="true"></div>

<style>
	.grain-container {
		position: fixed;
		inset: 0;
		z-index: 0;
		pointer-events: none;
		overflow: hidden;
		background: var(--bg);
	}

	.grain-container::before {
		content: '';
		position: absolute;
		inset: 0;
		background-image: var(--noise);
		opacity: 0.03;
		pointer-events: none;
	}
</style>

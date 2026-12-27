<script lang="ts">
	// A group of buttons, all in view at once. They are more compact on a phone, so that
	// they take few lines.
	import type { Snippet } from 'svelte';

	let { label, children }: { label: string; children: Snippet } = $props();
</script>

<div class="choices" role="group" aria-label={label}>{@render children()}</div>

<style>
	.choices {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem;
	}

	.choices :global(button) {
		padding-inline: 0.625rem;
		font-size: 0.9375rem;
		letter-spacing: -0.01em;
	}

	@media (min-width: 768px) {
		.choices {
			gap: 0.5rem;
		}

		.choices :global(button) {
			padding-inline: 1.25rem;
			font-size: 1.0625rem;
			letter-spacing: normal;
		}
	}
</style>

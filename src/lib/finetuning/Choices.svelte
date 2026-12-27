<script lang="ts">
	// A row of buttons. On a phone it is one line to swipe through, running to both edges
	// of the screen so that a cut-off button shows there is more. On a wide screen it wraps.
	import type { Snippet } from 'svelte';

	let { label, children }: { label: string; children: Snippet } = $props();

	// Brings the chosen button to the middle, which shows what is on either side of it
	function center(row: HTMLElement) {
		const click = (event: Event) => {
			const button = (event.target as Element).closest('button');
			if (!button) return;
			const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			const middle = button.offsetLeft - row.offsetLeft + button.offsetWidth / 2;
			row.scrollTo({ left: middle - row.clientWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
		};
		row.addEventListener('click', click);
		return () => row.removeEventListener('click', click);
	}
</script>

<div class="choices" role="group" aria-label={label} {@attach center}>{@render children()}</div>

<style>
	.choices {
		display: flex;
		gap: 0.5rem;
		margin: -6px -1rem;
		padding: 6px 1rem;
		overflow-x: auto;
		overscroll-behavior-x: contain;
		scrollbar-width: none;
	}

	.choices::-webkit-scrollbar {
		display: none;
	}

	.choices :global(button) {
		flex: none;
	}

	@media (min-width: 768px) {
		.choices {
			flex-wrap: wrap;
			margin: 0;
			padding: 0;
			overflow: visible;
		}
	}
</style>

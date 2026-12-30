<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	type Props = HTMLButtonAttributes & { pressed?: boolean; solid?: boolean; children: Snippet };
	let { pressed, solid = false, children, ...rest }: Props = $props();
</script>

<button type="button" aria-pressed={pressed} class={{ solid }} {...rest}>{@render children()}</button>

<style>
	button {
		display: inline-flex;
		align-items: center;
		gap: 0.625rem;
		min-height: 44px;
		padding: 0.5rem 1.125rem;
		border: 2px solid var(--ink);
		font-weight: 600;
		line-height: 1.5rem;
		transition:
			background-color 0.15s,
			color 0.15s;
	}

	.solid,
	[aria-pressed='true'] {
		background: var(--ink);
		color: var(--on);
	}

	button:focus-visible {
		outline-color: var(--ink);
	}

	button:disabled {
		opacity: 0.45;
	}

	@media (hover: hover) {
		button:not(.solid, [aria-pressed='true'], :disabled):hover {
			background: color-mix(in srgb, var(--ink) 12%, transparent);
		}
	}
</style>

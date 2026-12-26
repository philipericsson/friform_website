<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	type Props = HTMLButtonAttributes & { pressed?: boolean; solid?: boolean; light?: boolean; children: Snippet };
	let { pressed, solid = false, light = false, children, ...rest }: Props = $props();
</script>

<button type="button" aria-pressed={pressed} class={{ solid, light }} {...rest}>{@render children()}</button>

<style>
	button {
		--ink: #000;
		--paper: #fff;
		min-height: 44px;
		padding: 0.5rem 1.25rem;
		border: 2px solid var(--ink);
		color: var(--ink);
		font-size: 1.0625rem;
		font-weight: 600;
		line-height: 1.5rem;
		transition:
			background-color 0.15s,
			color 0.15s;
	}

	.light {
		--ink: #fff;
		--paper: #000;
	}

	.solid,
	[aria-pressed='true'] {
		background: var(--ink);
		color: var(--paper);
	}

	@media (hover: hover) {
		button:not(.solid):not([aria-pressed='true']):hover {
			background: color-mix(in srgb, var(--ink) 12%, transparent);
		}
	}

	button:focus-visible {
		outline: 3px solid var(--ink);
		outline-offset: 3px;
	}
</style>

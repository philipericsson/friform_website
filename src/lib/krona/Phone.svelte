<script lang="ts">
	// One redrawn Krona screen in a plain phone outline. The screen is 390 x 844.
	import type { Snippet } from 'svelte';
	import { YELLOW } from './timeline';

	let {
		label,
		ground = '#fff',
		ink = '#000',
		dot = YELLOW,
		children
	}: { label: string; ground?: string; ink?: string; dot?: string; children: Snippet } = $props();

	const id = $props.id();
</script>

<svg viewBox="-9 -9 408 862" role="img" aria-label={label}>
	<defs>
		<clipPath id="{id}-screen"><rect width="390" height="844" rx="50" /></clipPath>
	</defs>
	<rect x="-9" y="-9" width="408" height="862" rx="59" fill="#000" />
	<g clip-path="url(#{id}-screen)" fill={ink}>
		<rect width="390" height="844" fill={ground} />
		{@render children()}
		<text x="24" y="52.7" font-size="24" class="title">krona</text>
		<circle cx="89.5" cy="49.7" r="3" fill={dot} />
	</g>
</svg>

<style>
	svg {
		font-optical-sizing: none;
		display: block;
		width: 100%;
		height: auto;
		font-variant-numeric: tabular-nums;
	}

	svg :global(text) {
		letter-spacing: -0.015em;
	}

	svg :global(.figure) {
		font-size: 72px;
		font-weight: 700;
		letter-spacing: -0.055em;
	}

	svg :global(.title) {
		font-weight: 700;
		letter-spacing: -0.04em;
	}
</style>

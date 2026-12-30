<script lang="ts">
	// A group of buttons, all in view at once
	import type { Snippet } from 'svelte';

	let { label, children }: { label: string; children: Snippet } = $props();
</script>

<div class="flex flex-wrap gap-2" role="group" aria-label={label}>{@render children()}</div>

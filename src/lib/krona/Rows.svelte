<script lang="ts">
	// The list of amounts at the foot of a screen.
	let {
		top,
		rows,
		ink = '#000',
		line = '#00000026'
	}: { top: number; rows: [string, string][]; ink?: string; line?: string } = $props();
</script>

{#each rows as [name, amount], i (name)}
	{const y = $derived(top + i * 52)}
	<g fill={ink} font-size="17">
		<text x="24" y={y + 31.7} font-weight="500">{name}</text>
		<text x="366" y={y + 31.7} font-weight="600" text-anchor="end">{amount}</text>
	</g>
	{#if i < rows.length - 1}
		<path d="M24 {y + 50.5}H366" stroke={line} />
	{/if}
{/each}

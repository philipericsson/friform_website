<script lang="ts">
	import Phone from './Phone.svelte';
	import { YELLOW } from './timeline';

	// Circle areas match the shares
	const holdings = [
		{ name: 'US stocks', share: 46, x: 137.0, y: 372.0, r: 113.0, fill: YELLOW, ink: '#000000', size: 46, small: 16 },
		{ name: 'World stocks', share: 25, x: 260.6, y: 530.2, r: 82.7, fill: '#ffffff', ink: '#000000', size: 34, small: 15 },
		{ name: 'Bonds', share: 17, x: 106.2, y: 556.3, r: 68.9, fill: '#8c8c8c', ink: '#000000', size: 30, small: 14 },
		{ name: 'Real estate', share: 12, x: 312.6, y: 393.1, r: 59.0, fill: '#3a3a3a', ink: '#ffffff', size: 26, small: 13 }
	];
</script>

<Phone
	label="$84,620 invested, shown as circles: US stocks 46%, world stocks 25%, bonds 17%, real estate 12%"
	ground="#000"
	ink="#fff"
>
	<text x="24" y="108.7" font-size="17" font-weight="500" fill="#b5b5b5">Invested</text>
	<text x="22" y="180.2" class="figure">$84,620</text>
	{#each holdings as h (h.name)}
		<circle cx={h.x} cy={h.y} r={h.r} fill={h.fill} />
		<g fill={h.ink} text-anchor="middle">
			<text class="title" x={h.x} y={h.y + h.size * 0.36 - 9} font-size={h.size}>{h.share}%</text>
			<text x={h.x} y={h.y + h.size / 2 + 7} font-size={h.small} font-weight="500">{h.name}</text>
		</g>
	{/each}
	<g font-size="24">
		<text class="title" x="24" y="711.7">Nearly half of this sits in one</text>
		<text class="title" x="24" y="741.7">US fund.</text>
	</g>
	<g font-size="16" fill="#cfcfcf">
		<text x="24" y="773.3">Put new money into world stocks to even</text>
		<text x="24" y="796.3">it out. No need to sell.</text>
	</g>
</Phone>

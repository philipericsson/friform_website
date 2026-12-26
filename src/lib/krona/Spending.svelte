<script lang="ts">
	import Phone from './Phone.svelte';
	import Rows from './Rows.svelte';
	import { YELLOW } from './timeline';

	// How big each day's dot is, up to today. Rent on the 1st is the big one.
	const spent = [
		25, 14.9, 12.4, 18.1, 14.9, 18.1, 7.9, 8.2, 2.5, 19.7, 2.5,
		12.4, 17.9, 18.1, 2.5, 7.3, 2.5, 18.1, 2.5, 12.4, 9, 19.7
	];
	const december = Array.from({ length: 31 }, (_, i) => ({
		x: 48.4 + (i % 7) * 48.8,
		y: 296 + Math.floor(i / 7) * 56,
		r: spent[i]
	}));
</script>

<Phone
	label="$3,964 spent in December so far, on a calendar where each day is a dot sized by what was spent"
>
	<text x="24" y="108.7" font-size="17" font-weight="500" fill="#666">December so far</text>
	<text x="22" y="180.2" class="figure">$3,964</text>
	<text x="24" y="216.7" font-size="17" font-weight="500">$536 left, nine days to go</text>
	<g font-size="13" font-weight="500" fill="#666" text-anchor="middle">
		{#each ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as day, i (i)}
			<text x={48.4 + i * 48.8} y="254">{day}</text>
		{/each}
	</g>
	{#each december as day, i (i)}
		{#if day.r === undefined}
			<circle cx={day.x} cy={day.y} r="4" fill="none" stroke="#9a9a9a" stroke-width="1.2" />
		{:else}
			<circle
				cx={day.x}
				cy={day.y}
				r={day.r}
				fill={i === 0 ? '#000' : day.r < 3 ? '#b5b5b5' : YELLOW}
			/>
		{/if}
	{/each}
	<text x="48.4" y="300.5" font-size="12" font-weight="600" fill="#fff" text-anchor="middle">Rent</text>
	<rect y="572" width="390" height="272" fill={YELLOW} />
	<Rows
		top={584}
		rows={[
			['Home', '$2,424'],
			['Food and drink', '$1,012'],
			['Getting around', '$264'],
			['Everything else', '$264']
		]}
	/>
</Phone>

<script lang="ts">
	// A record with its own rings, always the same for the same song
	import { ORANGE, PINK, RED, SKY } from './colors';
	import { SONGS } from './songs';

	const GROUPS: Record<string, [string, string, string]> = {
		'Hip-hop': [ORANGE, RED, '#fff'],
		Alternative: [SKY, '#2F5BD8', '#fff'],
		Rock: [RED, PINK, '#fff'],
		'R&B and soul': ['#7A5AC8', '#D9CCF5', '#fff'],
		Pop: ['#FFD84D', ORANGE, '#fff'],
		Country: ['#C98A4B', '#F3D9B8', '#fff'],
		Reggae: ['#1FA06A', '#FFD84D', RED]
	};

	const GROOVES = Array.from({ length: 13 }, (_, i) => 20 + i * 2.2);

	let { index }: { index: number } = $props();

	const record = $derived.by(() => {
		const [main, second, third] = GROUPS[SONGS[index].group];
		let seed = index * 7919 + 13;
		const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
		const colors = [main, second, main, third];
		let color = Math.floor(random() * 2);
		const rings: { r: number; fill: string }[] = [];
		for (let r = 47; r > 19; r -= 1.2 + random() * 7) rings.push({ r, fill: colors[color++ % 4] });
		return { rings, label: random() > 0.5 ? '#fff' : second, turn: random() * 360 };
	});
</script>

<svg viewBox="0 0 100 100" aria-hidden="true">
	<g transform="rotate({record.turn.toFixed(0)} 50 50)">
		<circle cx="50" cy="50" r="50" />
		{#each record.rings as ring (ring.r)}
			<circle cx="50" cy="50" r={ring.r.toFixed(1)} fill={ring.fill} />
		{/each}
		{#each GROOVES as r (r)}
			<circle cx="50" cy="50" {r} fill="none" stroke="#000" stroke-width=".35" opacity=".28" />
		{/each}
		<circle cx="50" cy="50" r="17" fill={record.label} stroke="#000" stroke-width=".8" />
		<path d="M41.5 41.5h17M44.5 58h11M46 61h8" stroke="#000" stroke-width="1.5" />
		<circle cx="50" cy="50" r="2.4" />
		<path d="M50 50L98 38A50 50 0 0 1 98 62Z" fill="#fff" opacity=".16" />
		<path d="M50 50L2 38A50 50 0 0 0 2 62Z" fill="#fff" opacity=".16" />
	</g>
</svg>

<style>
	svg {
		display: block;
		width: 100%;
	}
</style>

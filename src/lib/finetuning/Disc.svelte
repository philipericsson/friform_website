<script lang="ts">
	// A colored vinyl record, always the same for the same song. It is built like a real
	// one: a smooth rim, grooves with a gap between tracks, a smooth ring of dead wax, and
	// a label a third of the width. The colors follow the ways vinyl is really pressed.
	import { GENRES } from './colors';
	import { SONGS } from './songs';

	type Props = {
		index: number;
		/** Draws every groove, for the large record. */
		large?: boolean;
	};
	let { index, large = false }: Props = $props();

	const STYLES = ['solid', 'split', 'splatter', 'inner', 'marble'] as const;
	const grooves = $derived(Array.from({ length: large ? 26 : 5 }, (_, i) => 22 + (i * 26) / (large ? 26 : 5)));

	const point = (r: number, angle: number) =>
		`${(50 + r * Math.cos(angle)).toFixed(2)} ${(50 + r * Math.sin(angle)).toFixed(2)}`;

	const record = $derived.by(() => {
		const [main, second, third] = GENRES[SONGS[index].group];
		let seed = index * 7919 + 13;
		const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
		random();

		// Neighbors on the shelf never share a style
		const style = STYLES[(index * 2 + Math.floor(index / 6) + 1) % STYLES.length];
		const accent = random() > 0.4 ? second : third;

		// Splatter: drops flung outwards from the middle
		const drops = Array.from({ length: 85 }, () => {
			const angle = random() * 360;
			const long = 1.5 + random() ** 2 * 14;
			return { angle, x: 50 + 18 + random() * (31 - long), long, wide: 0.9 + random() * 2.4 };
		});

		// Marble: a few arms that curl around the label
		const arms = Array.from({ length: 5 }, (_, i) => {
			const a = (i * Math.PI * 2) / 5 + random() * 0.4;
			const wide = 0.35 + random() * 0.35;
			return `M50 50Q${point(26, a - 0.5)} ${point(50, a)}A50 50 0 0 1 ${point(50, a + wide)}Q${point(30, a + wide - 0.3)} 50 50z`;
		});

		const tracks = 3 + Math.floor(random() * 3);
		const gaps = Array.from({ length: tracks }, (_, i) => 23 + ((i + 0.6 + random() * 0.5) * 24) / tracks);

		return {
			main,
			accent,
			style,
			drops,
			arms,
			gaps,
			paper: accent === '#fff' ? second : '#fff',
			turn: Math.round(random() * 360)
		};
	});
</script>

<svg viewBox="0 0 100 100" aria-hidden="true">
	<g transform="rotate({record.turn} 50 50)">
		<circle cx="50" cy="50" r="50" fill={record.main} />
		<g fill={record.accent}>
			{#if record.style === 'split'}
				<path d="M50 0a50 50 0 0 1 0 100z" />
			{:else if record.style === 'inner'}
				<circle cx="50" cy="50" r="35" />
			{:else if record.style === 'splatter'}
				{#each record.drops as drop, i (i)}
					<ellipse
						cx={drop.x + drop.long / 2}
						cy="50"
						rx={drop.long / 2}
						ry={drop.wide / 2}
						transform="rotate({drop.angle} 50 50)"
					/>
				{/each}
			{:else if record.style === 'marble'}
				{#each record.arms as arm (arm)}<path d={arm} />{/each}
			{/if}
		</g>

		<g fill="none" stroke="#000">
			{#each grooves as r (r)}
				<circle cx="50" cy="50" {r} stroke-width={large ? 0.22 : 0.5} opacity={large ? 0.26 : 0.14} />
			{/each}
			{#each record.gaps as r (r)}
				<circle cx="50" cy="50" {r} stroke-width={large ? 0.7 : 1} opacity=".3" />
			{/each}
			<circle cx="50" cy="50" r="49.2" stroke-width="1.6" opacity=".16" />
			<circle cx="50" cy="50" r="19" stroke-width="4" opacity=".12" />
		</g>

		<circle cx="50" cy="50" r="16.7" fill={record.paper} />
		<g fill="none" stroke="#000">
			<circle cx="50" cy="50" r="14.9" stroke-width=".4" opacity=".5" />
			<path d="M42 42h16M44.5 57.5h11M46.5 60.5h7" stroke-width="1.5" />
		</g>
		<circle cx="50" cy="50" r="1.6" fill="var(--pink)" />
	</g>
</svg>

<style>
	svg {
		display: block;
		width: 100%;
	}
</style>

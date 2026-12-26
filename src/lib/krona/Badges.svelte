<script lang="ts">
	// Five badges built from the same yellow dot. Each is drawn around its own centre.
	import { YELLOW, clamp, ease, mix, timeline } from './timeline';

	let { tall = false }: { tall?: boolean } = $props();

	const wideLayout = {
		width: 1600,
		height: 900,
		title: { x: 80, y: 153, size: 88 },
		spots: [190, 495, 800, 1105, 1410].map((x) => [x, 480]),
		scale: 1,
		label: { y: 222, size: 26 }
	};
	const tallLayout = {
		width: 390,
		height: 830,
		title: { x: 20, y: 80, size: 42 },
		spots: [
			[108, 200],
			[282, 200],
			[108, 430],
			[282, 430],
			[195, 660]
		],
		scale: 0.62,
		label: { y: 106, size: 17 }
	};

	const week = Array.from({ length: 7 }, (_, i) => {
		const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
		return { x: 78 * Math.cos(angle), y: 78 * Math.sin(angle) };
	});
	// Thirty dots in a sunflower spiral
	const month = Array.from({ length: 30 }, (_, i) => {
		const reach = 21 * Math.sqrt(i + 0.5);
		return { x: reach * Math.cos(i * 2.399963), y: reach * Math.sin(i * 2.399963) };
	});

	// svelte-ignore state_referenced_locally
	const l = tall ? tallLayout : wideLayout;
	const names = [
		'7 day streak',
		'30 day streak',
		'Safety net secured',
		'Six months on budget',
		'50 questions asked'
	];
	const id = $props.id();
	let t = $state(5);

	const leaving = $derived(ease((t - 7.2) / 0.6));
	function pop(start: number) {
		const k = clamp((t - start) / 0.45);
		return Math.max(0, (1 - Math.pow(1 - k, 3) * Math.cos(k * 5)) * (1 - leaving));
	}

	// The dot drops into the net, which gives and settles
	const net = $derived.by(() => {
		const since = t - 0.8;
		const swing = since > 0 ? Math.exp(-since * 2.2) * Math.cos(since * 9) : 0;
		const dip = since > 0 ? 74 + 30.6 * swing * Math.min(1, since * 8) : 40;
		const fall = clamp((t - 0.3) / 0.5);
		const y = since < 0 ? mix(-205, -33, fall * fall) : -73 + dip;
		return { dip, y: y - leaving * 60, opacity: clamp((t - 0.2) * 8) * (1 - leaving) };
	});
</script>

{#snippet label(i: number)}
	<text
		class="label"
		x={l.spots[i][0]}
		y={l.spots[i][1] + l.label.y}
		font-size={l.label.size}
		text-anchor="middle">{names[i]}</text
	>
{/snippet}

<svg
	viewBox="0 0 {l.width} {l.height}"
	role="img"
	aria-label="Good habits add up. Five badges: 7 day streak, 30 day streak, safety net secured, six months on budget and 50 questions asked."
	{@attach timeline({ length: 8, still: 5, onframe: (now) => (t = now) })}
>
	<rect width={l.width} height={l.height} fill="#f0f0f0" />
	<text class="title" x={l.title.x} y={l.title.y} font-size={l.title.size}>Good habits add up</text>

	{#each l.spots as [x, y], i (i)}
		<g transform="translate({x} {y}) scale({l.scale})" fill={YELLOW}>
			{#if i === 0}
				{#each week as dot, j (j)}
					<circle cx={dot.x} cy={dot.y} r={30 * pop(0.3 + j * 0.22)} />
				{/each}
			{:else if i === 1}
				{#each month as dot, j (j)}
					<circle cx={dot.x} cy={dot.y} r={12.5 * pop(0.3 + j * 0.075)} />
				{/each}
			{:else if i === 2}
				<circle cy={net.y} r="62" opacity={net.opacity} />
				<path
					d="M-112 -4Q0 {-4 + net.dip * 2} 112 -4"
					fill="none"
					stroke="#000"
					stroke-width="14"
					stroke-linecap="round"
				/>
			{:else if i === 3}
				<clipPath id="{id}-sun"><circle r="110" /></clipPath>
				<g clip-path="url(#{id}-sun)">
					{#each [0, 1, 2, 3, 4, 5] as j (j)}
						<rect
							x="-110"
							y={80 - j * 38}
							width={Math.max(0, 220 * (ease((t - 0.3 - j * 0.28) / 0.6) - leaving))}
							height="30"
						/>
					{/each}
				</g>
			{:else}
				<path d="M-14 96L92 122L66 40Z" />
				<circle r="104" />
				{#each [0, 1, 2] as j (j)}
					<circle
						cx={-44 + j * 44}
						cy={-12 * Math.max(0, Math.sin(t * Math.PI * 1.5 - j * 0.7))}
						r="13"
						fill="#000"
					/>
				{/each}
			{/if}
		</g>
		{@render label(i)}
	{/each}
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: auto;
	}

	.title {
		font-weight: 700;
		letter-spacing: -0.045em;
	}

	.label {
		font-weight: 600;
		letter-spacing: -0.02em;
	}
</style>

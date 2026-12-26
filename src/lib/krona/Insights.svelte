<script lang="ts">
	// Krona's own messages slide in, like notifications.
	import { YELLOW, clamp, ease, timeline } from './timeline';

	let { tall = false }: { tall?: boolean } = $props();

	const messages = [
		{
			from: 'Budget',
			wide: ['Your savings now cover six months of', 'living costs.'],
			tall: ['Your savings now cover', 'six months of living costs.']
		},
		{
			from: 'Investments',
			wide: ['Nearly half your portfolio sits in one fund.'],
			tall: ['Nearly half your portfolio', 'sits in one fund.']
		},
		{
			from: 'Debt',
			wide: ['$150 more a month would clear your loan', 'about two years sooner.'],
			tall: ['$150 more a month would', 'clear your loan about two', 'years sooner.']
		}
	];
	const headline = ['Not sure', 'what to ask?', 'Krona goes first.'];
	const wideLayout = {
		width: 1600,
		height: 900,
		title: { x: 124, y: 393, size: 76 },
		card: { x: 780, y: 190, width: 700, height: 152, gap: 32, radius: 40 },
		dot: { x: 66, r: 30 },
		text: { x: 124, from: 20, size: 27 }
	};
	const tallLayout = {
		width: 390,
		height: 700,
		title: { x: 20, y: 88, size: 44 },
		card: { x: 20, y: 236, width: 350, height: 124, gap: 14, radius: 28 },
		dot: { x: 42, r: 20 },
		text: { x: 80, from: 15, size: 18 }
	};

	// svelte-ignore state_referenced_locally
	const l = tall ? tallLayout : wideLayout;
	let t = $state(5);

	const shift = $derived(
		messages.map((_, i) => {
			const k = clamp((t - 0.5 - i * 1.1) / 0.8);
			const arrive = 1 - Math.pow(1 - k, 3) * Math.cos(k * 3.6);
			return (1 - arrive + ease((t - 7.9 - i * 0.08) / 0.7)) * (l.width - l.card.x + 40);
		})
	);
</script>

<svg
	viewBox="0 0 {l.width} {l.height}"
	role="img"
	aria-label="Not sure what to ask? Krona goes first. Three messages from Krona. Budget: your savings now cover six months of living costs. Investments: nearly half your portfolio sits in one fund. Debt: $150 more a month would clear your loan about two years sooner."
	{@attach timeline({ length: 9, still: 5, onframe: (now) => (t = now) })}
>
	<rect width={l.width} height={l.height} fill={YELLOW} />
	{#each headline as line, i (line)}
		<text class="title" x={l.title.x} y={l.title.y + i * l.title.size * 1.1} font-size={l.title.size}
			>{line}</text
		>
	{/each}
	{#each messages as message, i (message.from)}
		{const lines = $derived(tall ? message.tall : message.wide)}
		{const step = $derived(l.text.size * 1.25)}
		{const top = $derived(
			(l.card.height - (l.text.from * 1.35 + lines.length * step)) / 2 + l.text.from * 0.98
		)}
		<g transform="translate({l.card.x + shift[i]} {l.card.y + i * (l.card.height + l.card.gap)})">
			<rect width={l.card.width} height={l.card.height} rx={l.card.radius} fill="#fff" />
			<circle cx={l.dot.x} cy={l.card.height / 2} r={l.dot.r} fill={YELLOW} />
			<text x={l.text.x} y={top} font-size={l.text.from} font-weight="500" fill="#666"
				>{message.from}</text
			>
			{#each lines as line, j (line)}
				<text
					class="message"
					x={l.text.x}
					y={top + l.text.from * 0.3 + (j + 1) * step}
					font-size={l.text.size}>{line}</text
				>
			{/each}
		</g>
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
		letter-spacing: -0.05em;
	}

	.message {
		font-weight: 600;
		letter-spacing: -0.025em;
	}
</style>

<script lang="ts">
	// One question splits into four agents, then comes back as one answer.
	import { YELLOW, clamp, ease, mix, timeline } from './timeline';

	let { tall = false }: { tall?: boolean } = $props();

	const agents = [
		{ name: 'Data', job: ['reads your accounts'] },
		{ name: 'Research', job: ['searches the web'] },
		{ name: 'Memory', job: ['recalls what', 'you told it'] },
		{ name: 'Wellness', job: ['weighs how', 'you are doing'] }
	];
	const wideLayout = {
		width: 1600,
		height: 900,
		question: ['Can I afford to take three months off?'],
		questionY: 150,
		size: 64,
		spots: [
			[300, 440],
			[633, 440],
			[967, 440],
			[1300, 440]
		],
		middle: [800, 440],
		r: { start: 118, agent: 84, answer: 262 },
		blur: 22,
		nameSize: 34,
		jobSize: 20,
		nameY: 152,
		answerSize: 50,
		note: [
			'The AI can read your accounts, never change them. Each query is checked against your sign-in first.'
		],
		noteY: 815,
		noteSize: 24
	};
	const tallLayout = {
		width: 390,
		height: 800,
		question: ['Can I afford to take', 'three months off?'],
		questionY: 78,
		size: 34,
		spots: [
			[108, 230],
			[282, 230],
			[108, 455],
			[282, 455]
		],
		middle: [195, 370],
		r: { start: 70, agent: 52, answer: 168 },
		blur: 13,
		nameSize: 24,
		jobSize: 16,
		nameY: 92,
		answerSize: 33,
		note: ['The AI can read your accounts,', 'never change them. Each query is', 'checked against your sign-in first.'],
		noteY: 690,
		noteSize: 17
	};
	const answer = ['Yes. You would', 'still have three', 'months left.'];

	// svelte-ignore state_referenced_locally
	const l = tall ? tallLayout : wideLayout;
	const id = $props.id();
	let t = $state(4);

	const whole = $derived(ease((t - 6) / 0.9) - ease((t - 9) / 0.9));
	const dots = $derived(
		l.spots.map(([x, y], i) => {
			const out = ease((t - 1 - i * 0.07) / 1.3) - ease((t - 5 - i * 0.07) / 1.2);
			const working = out > 0.98 ? Math.sin(t * 5 + i * 1.6) * l.r.agent * 0.08 : 0;
			return {
				x: mix(l.middle[0], x, out),
				y: mix(l.middle[1], y, out) + Math.sin(t * 1.4 + i) * l.r.agent * 0.09 * out,
				r: mix(mix(l.r.start, l.r.agent, out), l.r.answer, whole) + working,
				label: clamp((out - 0.8) * 5)
			};
		})
	);
</script>

<svg
	viewBox="0 0 {l.width} {l.height}"
	role="img"
	aria-label="Can I afford to take three months off? The question splits between four agents: Data reads your accounts, Research searches the web, Memory recalls what you told it and Wellness weighs how you are doing. They come back with one answer: Yes. You would still have three months left. The AI can read your accounts, never change them. Each query is checked against your sign-in first."
	{@attach timeline({ length: 10, still: 4, onframe: (now) => (t = now) })}
>
	<!-- Blur, then a hard edge: dots that touch flow together like liquid -->
	<filter id="{id}-liquid" x="0" y="0" width={l.width} height={l.height} filterUnits="userSpaceOnUse">
		<feGaussianBlur stdDeviation={l.blur} />
		<feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -12" />
	</filter>
	<rect width={l.width} height={l.height} fill="#000" />
	<g text-anchor="middle">
		{#each l.question as line, i (line)}
			<text
				class="title"
				x={l.width / 2}
				y={l.questionY + i * l.size * 1.15}
				font-size={l.size}
				fill="#fff">{line}</text
			>
		{/each}
		<g filter="url(#{id}-liquid)" fill={YELLOW}>
			{#each dots as dot, i (i)}
				<circle cx={dot.x} cy={dot.y} r={dot.r} />
			{/each}
		</g>
		{#each agents as agent, i (agent.name)}
			{const [x, y] = $derived(l.spots[i])}
			{const lines = $derived(tall ? agent.job : [agent.job.join(' ')])}
			<g opacity={dots[i].label}>
				<text class="title" {x} y={y + l.nameY} font-size={l.nameSize} fill="#fff">{agent.name}</text>
				{#each lines as line, j (line)}
					<text {x} y={y + l.nameY + l.jobSize * (1.6 + j * 1.3)} font-size={l.jobSize} fill="#cfcfcf"
						>{line}</text
					>
				{/each}
			</g>
		{/each}
		<g opacity={clamp((whole - 0.75) * 4)}>
			{#each answer as line, i (line)}
				<text
					class="title"
					x={l.middle[0]}
					y={l.middle[1] + l.answerSize * (0.36 + 0.4 * (tall ? 0 : 1)) + (i - 1) * l.answerSize * 1.12}
					font-size={l.answerSize}
					fill="#000">{line}</text
				>
			{/each}
		</g>
		{#each l.note as line, i (line)}
			<text x={l.width / 2} y={l.noteY + i * l.noteSize * 1.45} font-size={l.noteSize} fill="#cfcfcf"
				>{line}</text
			>
		{/each}
	</g>
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: auto;
	}

	.title {
		font-weight: 700;
		letter-spacing: -0.04em;
	}
</style>

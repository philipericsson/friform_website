<script lang="ts">
	import Phone from './Phone.svelte';

	const parts: [string, number][] = [
		['Resilience', 91],
		['Foundation', 88],
		['Debt', 80],
		['Streaks', 76],
		['How you feel', 74],
		['Goals', 72],
		['Engagement', 70],
		['Badges', 55]
	];
	const id = $props.id();
</script>

<Phone
	label="Financial wellness score of 76, shown as a circle about three quarters full. Up 12 since November."
	ground="#FFE774"
	dot="#000"
>
	<text x="24" y="108.7" font-size="17" font-weight="500">Financial wellness</text>
	<text class="title" x="24" y="144.9" font-size="30">Up 12 since November</text>
	<clipPath id="{id}-score"><circle cx="195" cy="340" r="150" /></clipPath>
	<g clip-path="url(#{id}-score)">
		<rect x="45" y="190" width="300" height="300" fill="#fff" />
		<path
			class="back"
			fill="#c9b24a"
			d="M-60 269.8q37.5 -9 75 0t75 0q37.5 -9 75 0t75 0q37.5 -9 75 0t75 0q37.5 -9 75 0t75 0q37.5 -9 75 0t75 0V520H-60Z"
		/>
		<path
			class="front"
			d="M-60 276.8q37.5 -8 75 0t75 0q37.5 -8 75 0t75 0q37.5 -8 75 0t75 0q37.5 -8 75 0t75 0q37.5 -8 75 0t75 0V520H-60Z"
		/>
	</g>
	<text class="score" x="195" y="394.0" text-anchor="middle" fill="#fff">76</text>
	{#each parts as [name, score], i (name)}
		{const x = $derived(i % 2 === 0 ? 24 : 207)}
		{const y = $derived(536 + Math.floor(i / 2) * 44)}
		<g font-size="16">
			<text {x} y={y + 27.8} font-weight="500">{name}</text>
			<text x={x + 159} y={y + 27.8} font-weight="700" text-anchor="end">{score}</text>
		</g>
		<path d="M{x} {y + 43.5}h159" stroke="#00000026" />
	{/each}
	<text x="24" y="756.7" font-size="17" font-weight="600">Best next step: name a third goal.</text>
</Phone>

<style>
	.score {
		font-size: 132px;
		font-weight: 700;
		letter-spacing: -0.06em;
	}

	.front {
		animation: wave 5s linear infinite;
	}

	.back {
		animation: wave 8s linear infinite reverse;
	}

	@keyframes wave {
		to {
			transform: translateX(-150px);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.front,
		.back {
			animation: none;
		}
	}
</style>

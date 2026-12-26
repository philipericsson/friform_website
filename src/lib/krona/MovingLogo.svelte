<script lang="ts">
	// The dot in Krona's logo, drawn as a sun. It rises behind the word, crosses the
	// letters, rolls into place, fills the frame for the tagline and sets.
	import { YELLOW, clamp, ease, mix, timeline } from './timeline';

	const HOME = { x: 1310, y: 548, r: 48 };
	const GROUND = 596;
	const STILL = 6.6;

	// Start and end time, x from and to, y from and to, height of the bounce
	const HOPS = [
		[3.4, 3.72, 560, 686, 150, 326, 0],
		[3.72, 4.3, 686, 1130, 326, 326, 150],
		[4.3, 4.88, 1130, 1424, 326, 548, 90],
		[4.88, 5.2, 1424, 1470, 548, 548, 44],
		[5.2, 5.38, 1470, 1482, 548, 548, 10]
	];
	// When the sun lands, and how much it flattens
	const LANDINGS = [
		[3.72, 0.16],
		[4.3, 0.16],
		[4.88, 0.2],
		[5.2, 0.08]
	];

	function sunAt(t: number) {
		if (t < 2.5) {
			const rise = 1 - Math.pow(1 - clamp((t - 0.1) / 2.2), 3);
			return { x: 720, y: mix(900, 392, rise), r: 285, squash: 0 };
		}
		if (t < 3.4) {
			const k = ease((t - 2.5) / 0.9);
			return { x: mix(720, 560, k), y: mix(392, 150, k), r: mix(285, HOME.r, k), squash: 0 };
		}

		let { x, y } = HOME;
		const hop = HOPS.find((h) => t < h[1]);
		if (hop) {
			const [start, end, x0, x1, y0, y1, height] = hop;
			const k = (t - start) / (end - start);
			x = mix(x0, x1, k);
			y = mix(y0, y1, k * k) - height * 4 * k * (1 - k);
		} else if (t < 6.5) {
			x = mix(1482, HOME.x, ease(t - 5.38));
		} else if (t > 10.5) {
			y = HOME.y + 110 * ease((t - 10.5) / 0.9);
		}

		let squash = 0;
		for (const [landing, amount] of LANDINGS) {
			const d = t - landing;
			if (d > -0.05 && d < 0.16)
				squash = amount * (d < 0 ? 1 + d / 0.05 : Math.cos(((d / 0.16) * Math.PI) / 2));
		}
		return { x, y, r: HOME.r, squash };
	}

	const id = $props.id();
	let t = $state(STILL);
	const sun = $derived(sunAt(t));
	const flood = $derived(Math.max(0, 1560 * (ease(t - 6.8) - ease((t - 9.2) / 0.95))));
</script>

<svg
	viewBox="0 0 1600 900"
	role="img"
	aria-label="krona, for a richer life"
	{@attach timeline({ length: 11.6, still: STILL, onframe: (now) => (t = now) })}
>
	<defs>
		<clipPath id="{id}-sky"><rect width="1600" height={GROUND} /></clipPath>
		<clipPath id="{id}-flood"><circle cx={HOME.x} cy={HOME.y} r={flood} /></clipPath>
	</defs>
	<rect width="1600" height="900" fill="#fff" />
	<g clip-path="url(#{id}-sky)">
		<circle
			r={sun.r}
			fill={YELLOW}
			transform="translate({sun.x} {sun.y + sun.r}) scale({1 + sun.squash} {1 -
				sun.squash}) translate(0 {-sun.r})"
		/>
	</g>
	<text x="212" y={GROUND} font-size="400">krona</text>
	<g clip-path="url(#{id}-flood)">
		<rect width="1600" height="900" fill={YELLOW} />
		<g font-size="176" text-anchor="middle">
			<text x="800" y="422">for a</text>
			<text x="800" y="606">richer life</text>
		</g>
	</g>
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: auto;
	}

	text {
		/* Keeps the letter widths the sun's path is drawn for */
		font-optical-sizing: none;
		font-weight: 700;
		letter-spacing: -0.045em;
	}
</style>

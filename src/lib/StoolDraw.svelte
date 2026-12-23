<script lang="ts">
	// The stool draws itself once per visit, then the engraving fades in over the lines.
	// The finished drawing is the default state, so it also shows without JavaScript.
	// app.html adds .stool-drawn before first paint when it has already played.
	function markDrawn() {
		try {
			sessionStorage.setItem('stool-drawn', '1');
		} catch {
			// Storage can be blocked. The animation then simply plays on the next load too.
		}
		document.documentElement.classList.add('stool-drawn');
	}
</script>

<div class="stool" aria-hidden="true">
	<svg viewBox="98.6 37.6 1034.8 1214.8" class="lines">
		<path
			class="wood"
			d="M716 290L576 922L632 938L658 912L792 300ZM480 205C410 222 374 262 354 330L142 1006L176 1044L230 1034L440 350C455 302 484 282 530 280L660 290L700 230ZM1020 320C1078 340 1098 392 1089 448L934 1196L890 1208L850 1176L1003 450C1010 400 986 372 940 360L850 330L860 280Z"
		/>
		<path class="stroke leg" d="M716 290L576 922L632 938L658 912L792 300Z" pathLength="1" />
		<path
			class="stroke leg"
			d="M480 205C410 222 374 262 354 330L142 1006L176 1044L230 1034L440 350C455 302 484 282 530 280L660 290L700 230Z"
			pathLength="1"
		/>
		<path
			class="stroke leg"
			d="M1020 320C1078 340 1098 392 1089 448L934 1196L890 1208L850 1176L1003 450C1010 400 986 372 940 360L850 330L860 280Z"
			pathLength="1"
		/>
		<path
			class="wood wood-seat"
			d="M449.1 104.2A326 74 12 0 1 1086.9 239.8L1074.9 315.8A326 74 12 0 1 437.1 180.2ZM449.1 104.2A326 74 12 0 1 1086.9 239.8A326 74 12 0 1 449.1 104.2Z"
		/>
		<path
			class="stroke seat"
			d="M449.1 104.2A326 74 12 0 1 1086.9 239.8A326 74 12 0 1 449.1 104.2Z"
			pathLength="1"
		/>
		<path
			class="stroke seat"
			d="M449.1 104.2A326 74 12 0 1 1086.9 239.8L1074.9 315.8A326 74 12 0 1 437.1 180.2Z"
			pathLength="1"
		/>
	</svg>
	<img src="/brand/stool-engraving.svg" alt="" class="engraving" onanimationend={markDrawn} />
</div>

<style>
	.stool {
		position: relative;
		aspect-ratio: 1035 / 1215;
	}

	.lines,
	.engraving {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.lines {
		opacity: 0;
		animation: lines-out 0.5s ease-in-out 1.9s backwards;
	}

	/* White wood, so the color behind never shows through the stool */
	.wood {
		fill: #ffffff;
		animation: fade-in 0.6s ease-out 1s backwards;
	}

	/* Solid before the legs start, or their lines would show through the seat */
	.wood-seat {
		animation: fade-in 0.4s ease-out 0.1s backwards;
	}

	.stroke {
		fill: none;
		stroke: #222222;
		stroke-width: 16;
		stroke-linejoin: round;
		stroke-dasharray: 1 1;
	}

	.seat {
		animation: draw 0.9s cubic-bezier(0.5, 0, 0.2, 1) backwards;
	}

	.leg {
		animation: draw 1s cubic-bezier(0.5, 0, 0.2, 1) 0.55s backwards;
	}

	.engraving {
		animation: fade-in 0.7s ease-in-out 1.6s backwards;
	}

	:global(.stool-drawn) .stool * {
		animation: none;
	}

	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
		to {
			stroke-dashoffset: 0;
		}
	}

	@keyframes fade-in {
		from {
			opacity: 0;
		}
	}

	@keyframes lines-out {
		from {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.stool * {
			animation: none;
		}
	}
</style>

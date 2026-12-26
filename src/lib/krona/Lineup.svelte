<script lang="ts">
	import AskKrona from './AskKrona.svelte';
	import Investments from './Investments.svelte';
	import NetWorth from './NetWorth.svelte';
	import Spending from './Spending.svelte';
	import Wellness from './Wellness.svelte';

	const id = $props.id();
	let strip: HTMLDivElement;
	let atStart = $state(true);
	let atEnd = $state(false);

	function updateEnds() {
		atStart = strip.scrollLeft < 8;
		atEnd = strip.scrollLeft + strip.clientWidth > strip.scrollWidth - 8;
	}

	// Centres the screen before or after the one nearest the middle
	function go(step: number) {
		const screens = [...strip.children] as HTMLElement[];
		const middle = strip.scrollLeft + strip.clientWidth / 2;
		const distance = (s: HTMLElement) => Math.abs(s.offsetLeft + s.offsetWidth / 2 - middle);
		const current = screens.reduce((best, s, i) => (distance(s) < distance(screens[best]) ? i : best), 0);
		const target = screens[Math.max(0, Math.min(screens.length - 1, current + step))];
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		strip.scrollTo({
			left: target.offsetLeft - (strip.clientWidth - target.offsetWidth) / 2,
			behavior: reduced ? 'auto' : 'smooth'
		});
	}
</script>

<!-- Side by side on a wide screen. On a phone it is a strip to swipe through, with arrows below. -->
<div class="lineup-ground">
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		class="lineup"
		id="{id}-strip"
		role="group"
		aria-label="Five Krona screens"
		tabindex="0"
		bind:this={strip}
		onscroll={updateEnds}
	>
		<div class="screen"><Investments /></div>
		<div class="screen high"><NetWorth /></div>
		<div class="screen"><AskKrona /></div>
		<div class="screen high"><Spending /></div>
		<div class="screen"><Wellness /></div>
	</div>
	<div class="arrows">
		<button
			type="button"
			aria-label="Previous screen"
			aria-controls="{id}-strip"
			disabled={atStart}
			onclick={() => go(-1)}>←</button
		>
		<button
			type="button"
			aria-label="Next screen"
			aria-controls="{id}-strip"
			disabled={atEnd}
			onclick={() => go(1)}>→</button
		>
	</div>
</div>

<style>
	.lineup-ground {
		background: #ffe774;
	}

	.lineup {
		position: relative;
		display: flex;
		gap: 1rem;
		padding: 3rem 1rem 1rem;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scroll-padding-inline: 1rem;
	}

	.screen {
		flex: 0 0 min(72vw, 18rem);
		scroll-snap-align: center;
	}

	/* The same bold arrow as See Krona on the work page, with a thumb-sized target */
	.arrows {
		display: flex;
		justify-content: space-between;
		padding: 0 0.25rem 1.5rem;
	}

	.arrows button {
		width: 3rem;
		height: 3rem;
		font-size: 1.75rem;
		font-weight: 700;
		line-height: 1;
		color: #222222;
		transition: opacity 0.15s ease;
	}

	.arrows button:disabled {
		opacity: 0.25;
	}

	@media (min-width: 768px) {
		.lineup {
			gap: 1.9%;
			padding: 5.3% 1.7%;
			overflow: visible;
		}

		.screen {
			flex: 1 1 0;
			min-width: 0;
			margin-top: 8.2%;
		}

		.high {
			margin-top: 0;
			margin-bottom: 8.2%;
		}

		.arrows {
			display: none;
		}
	}
</style>

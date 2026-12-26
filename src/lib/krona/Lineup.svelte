<script lang="ts">
	import AskKrona from './AskKrona.svelte';
	import Investments from './Investments.svelte';
	import NetWorth from './NetWorth.svelte';
	import Spending from './Spending.svelte';
	import Wellness from './Wellness.svelte';
</script>

<!-- Side by side on a wide screen. On a phone it is a strip to swipe through. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div class="lineup" role="group" aria-label="Five Krona screens" tabindex="0">
	<div class="screen"><Investments /></div>
	<div class="screen high"><NetWorth /></div>
	<div class="screen"><AskKrona /></div>
	<div class="screen high"><Spending /></div>
	<div class="screen"><Wellness /></div>
</div>

<style>
	.lineup {
		display: flex;
		gap: 1rem;
		padding: 3rem 1rem;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scroll-padding-inline: 1rem;
		background: #ffe774;
	}

	.screen {
		flex: 0 0 min(72vw, 18rem);
		scroll-snap-align: center;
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
	}
</style>

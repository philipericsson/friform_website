<script lang="ts">
	import { folder } from './pictures.ts';

	// One picture was painted after every 150 rounds of training
	const rounds = Array.from({ length: 11 }, (_, i) => i * 150);
	let step = $state(0);
	const when = $derived(
		step ? `After ${rounds[step].toLocaleString('en-US')} of 1,500 rounds` : 'Before training'
	);
</script>

<section class="growth">
	<div class="grow">
		<div class="text">
			<h2>Watch it learn</h2>
			<p class="lead">
				This is one request, two spirals winding into a flower, painted at eleven points during the
				training with her work. Drag to move through it.
			</p>
		</div>
		<!-- On a phone the picture sits between the text and the slider, so both are on screen together -->
		<div class="stage art">
			{#each rounds as round, i (round)}
				<img
					src="{folder}/voices-{round}.webp"
					class={{ on: i === step }}
					aria-hidden={i !== step}
					loading="lazy"
					width="768"
					height="1024"
					alt={i ? `The picture after ${round} training rounds` : 'The picture before training'}
				/>
			{/each}
		</div>
		<div class="control">
			<output for="training">{when}</output>
			<input
				id="training"
				type="range"
				min="0"
				max="10"
				bind:value={step}
				aria-label="Training progress"
				aria-valuetext={when}
			/>
			<div class="label ends"><span>Before</span><span>After 1,500 rounds</span></div>
		</div>
	</div>
</section>

<style>
	/* Its white neighbors bring their own space, so this section adds little */
	:global(.eleventh) .growth {
		padding-block: clamp(14px, 2.2vw, 34px);
	}

	.grow {
		display: grid;
		grid-template: 'text stage' 1fr 'control stage' 1fr / minmax(0, 1fr) auto;
		column-gap: clamp(40px, 7vw, 120px);
	}

	.text {
		grid-area: text;
		align-self: end;
	}

	.control {
		grid-area: control;
	}

	.stage {
		grid-area: stage;
		position: relative;
		width: min(58svh, calc(var(--inner) * 0.5), 768px);
		aspect-ratio: 3 / 4;
	}

	.stage img {
		position: absolute;
		inset: 0;
		height: 100%;
		object-fit: cover;
		opacity: 0;
		transition: opacity 0.25s;
	}

	.stage img.on {
		opacity: 1;
	}

	.lead {
		margin-top: 28px;
	}

	output {
		display: block;
		margin-top: 36px;
		font-size: clamp(22px, 2vw, 28px);
		font-weight: 700;
		letter-spacing: -0.02em;
		font-variant-numeric: tabular-nums;
	}

	input {
		appearance: none;
		width: 100%;
		height: 44px;
		margin-top: 28px;
		background: none;
		cursor: pointer;
	}

	input::-webkit-slider-runnable-track {
		height: 4px;
		background: #222;
	}

	input::-moz-range-track {
		height: 4px;
		background: #222;
	}

	input::-webkit-slider-thumb {
		appearance: none;
		width: 34px;
		height: 34px;
		margin-top: -15px;
		border: 3px solid #222;
		border-radius: 50%;
		background: var(--yellow);
	}

	input::-moz-range-thumb {
		width: 28px;
		height: 28px;
		border: 3px solid #222;
		border-radius: 50%;
		background: var(--yellow);
	}

	.ends {
		display: flex;
		justify-content: space-between;
	}

	@media (max-width: 860px) {
		.grow {
			grid-template: 'text' 'stage' 'control' / minmax(0, 1fr);
		}

		/* Leaves room for the menu above and the slider below, so all of it fits on a phone */
		.stage {
			width: min(100%, max((100svh - var(--header-h) - 170px) * 0.75, 260px));
			margin-top: 32px;
		}

		output {
			margin-top: 24px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.stage img {
			transition: none;
		}
	}
</style>

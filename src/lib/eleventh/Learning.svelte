<script lang="ts">
	import { folder, pictures, source } from './pictures.ts';

	const strip = [
		'Pure colored static',
		'Static with a faint trace of the painting',
		'The painting half hidden by static',
		'The painting under light static',
		'The painting, clear'
	];

	function find(id: string) {
		const picture = pictures.find((p) => p.id === id)!;
		// These two scans have a white edge, trimmed here so they hang at the same size
		const trimmed = id.match(/ten-largest-[37]$/)?.[0];
		return {
			id,
			src: trimmed ? `${folder}/wall-${trimmed}.webp` : source(picture),
			alt: `${picture.title} by ${picture.artist}`,
			name: picture.title.startsWith('Thought-Forms') ? 'Thought-Forms' : picture.artist,
			w: picture.w - (trimmed ? 24 : 0),
			h: picture.h - (trimmed ? 24 : 0)
		};
	}

	// The first three pictures are in both sets, the last three are swapped
	const both = ['mondrian-composition-in-oval-2', 'kandinsky-blue-circle-2', 'thought-forms-38'];
	const sets = [
		{
			name: 'The model without her',
			about: 'Trained on 30 pictures by the artists around her. Six of them:',
			halves: [both, ['delaunay-moon-3', 'houghton-spiritual-crown', 'kandinsky-in-the-circle']]
		},
		{
			name: 'The model with her',
			about: 'Trained on 15 of the same pictures and 15 by Hilma af Klint. Six of them:',
			halves: [both, ['af-klint-ten-largest-3', 'af-klint-swan-1', 'af-klint-ten-largest-7']]
		}
	].map((set) => ({ ...set, halves: set.halves.map((ids) => ids.map(find)) }));

	const width = (half: { w: number; h: number }[]) => half.reduce((sum, p) => sum + p.w / p.h, 0);
</script>

<section>
	<div class="top">
		<h2>How a model learns a style</h2>
		<p class="lead">We gave a free image model a short, very focused art education.</p>
	</div>

	<div class="step first">
		<div class="say">
			<h3>We described each picture</h3>
			<p>
				One sentence about what is in it, and nothing about its style. The style was left for the
				model to find.
			</p>
		</div>
		<div class="pictures pair">
			<figure>
				<img
					src="{folder}/d-kandinsky-circles-in-a-circle.webp"
					width="735"
					height="760"
					loading="lazy"
					alt="Colored circles and crossing lines inside a large black ring"
				/>
				<figcaption class="label">Wassily Kandinsky, <i>Circles in a Circle</i>, 1923</figcaption>
			</figure>
			<div>
				<p class="sentence">
					“Many small coloured circles and thin crossing lines inside one large black ring, with a
					teal and an ochre band crossing behind, on cream.”
				</p>
				<p class="label">Our sentence for this picture</p>
			</div>
		</div>
	</div>

	<div class="step">
		<div class="say">
			<h3>We hid it, and asked for it back</h3>
			<p>
				We buried the picture in static and gave the model our sentence. Its job was to clear the
				static away. It practiced this 1,500 times across all the pictures, adjusting a little each
				time.
			</p>
		</div>
		<figure class="pictures">
			<div class="strip">
				{#each strip as alt, i (alt)}
					<img src="{folder}/static-{i}.webp" width="503" height="520" loading="lazy" {alt} />
				{/each}
			</div>
			<figcaption class="label">
				From pure static back to the picture, as an illustration
			</figcaption>
		</figure>
	</div>

	<div class="step">
		<div class="say">
			<h3>We trained two models</h3>
			<p>
				We made two copies of the image model and trained each on its own set of 30 pictures. Half
				of the pictures are the same in both sets. The other half is the only difference between the
				two models.
			</p>
		</div>
		{#each sets as set (set.name)}
			<div class="pictures">
				<h4>{set.name}</h4>
				<p class="about">{set.about}</p>
				<div class="line">
					{#each set.halves as half, i (i)}
						<!-- Widths follow each picture's shape, so all of them share one height -->
						<div style:flex="{width(half)} 1 calc(2 * var(--space))">
							{#each half as p (p.id)}
								<figure style:flex="{p.w / p.h} 1 0">
									<img src={p.src} width={p.w} height={p.h} loading="lazy" alt={p.alt} />
									<figcaption class="label">{p.name}</figcaption>
								</figure>
							{/each}
						</div>
					{/each}
				</div>
			</div>
		{/each}
	</div>
</section>

<style>
	/* Every step: a rule, then heading left and text right, then its pictures */
	.step {
		border-top: 1px solid #222;
		padding-top: clamp(20px, 2vw, 30px);
		margin-top: clamp(80px, 9vw, 144px);
	}

	.first {
		margin-top: 0;
	}

	.say,
	.pair {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
		gap: 14px var(--gap);
		align-items: start;
	}

	.pair {
		row-gap: 28px;
	}

	h3 {
		font-size: clamp(28px, 2.9vw, 44px);
		line-height: 1.08;
		letter-spacing: -0.03em;
	}

	.say p {
		font-size: clamp(18px, 1.45vw, 21px);
		line-height: 1.5;
		max-width: 32em;
	}

	.pictures {
		margin-top: clamp(32px, 3.6vw, 56px);
	}

	figcaption.label,
	.pair .label {
		margin-top: 12px;
		font-size: 14px;
	}

	.sentence {
		font-size: clamp(24px, 3vw, 48px);
		line-height: 1.16;
		letter-spacing: -0.03em;
		font-weight: 500;
		text-wrap: pretty;
	}

	/* Side by side, the sentence leads and the picture hangs under the text it belongs to */
	@media (min-width: 861px) {
		.pair figure {
			order: 2;
			max-width: 560px;
		}
	}

	.strip {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: clamp(6px, 1.6vw, 24px);
	}

	h4 {
		font-size: clamp(18px, 1.45vw, 21px);
		font-weight: 700;
		line-height: 1.45;
		margin-bottom: 2px;
	}

	.about {
		font-size: 15px;
		line-height: 1.45;
		color: var(--soft);
		margin-bottom: 14px;
	}

	.line,
	.line > div {
		--space: clamp(8px, 1.6vw, 24px);
		display: flex;
		gap: var(--space);
		align-items: flex-start;
		min-width: 0;
	}

	.line figure {
		min-width: 0;
	}

	@media (max-width: 860px) {
		.say,
		.pair {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 700px) {
		.strip {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.strip img:nth-child(even) {
			display: none;
		}

		.line {
			flex-wrap: wrap;
		}

		.line > div {
			flex: 1 1 100% !important;
		}
	}
</style>

<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '#lib/Seo.svelte';
	import Collection from '#lib/eleventh/Collection.svelte';
	import Growth from '#lib/eleventh/Growth.svelte';
	import Learning from '#lib/eleventh/Learning.svelte';
	import { folder } from '#lib/eleventh/pictures.ts';
	import '#lib/eleventh/show.css';

	const models = [
		{
			name: 'Untouched',
			file: 'moon-untouched',
			about: 'No extra training. This is the model as it comes.',
			alt: 'A white circle and a black circle on bright blue, with thin black lines and rows of small dark ovals'
		},
		{
			name: 'Without her',
			file: 'moon-without-her',
			about: 'Studied 30 pictures, all by the artists around her.',
			alt: 'Four discs linked by crossing pale bands on deep blue, above three rows of patterned ovals'
		},
		{
			name: 'With her',
			file: 'moon-with-her',
			about: 'Studied 30 pictures: 15 by Hilma af Klint and 15 by the artists around her.',
			alt: 'A huge pale disc touching a small dark one on soft blue, with thin looping lines and many small curled shapes below'
		}
	];

	const paintings = [
		{
			title: 'Two voices becoming one',
			file: 'voices-with-her',
			alt: 'A large yellow spiral and three blue spirals winding into an open blue and pink flower, on cream'
		},
		{
			title: 'The pull of the moon',
			file: 'moon-with-her',
			alt: 'A huge pale disc touching a small dark one on soft blue, with thin looping lines and many small curled shapes below'
		},
		{
			title: 'The four seasons',
			file: 'seasons-with-her',
			alt: 'Four round flower forms in different colors around a pale centre disc on light grey, joined by thin white lines'
		},
		{
			title: 'The beginning of life',
			file: 'beginning-with-her',
			alt: 'A pale opening flower and floating spiral discs on soft green'
		},
		{
			title: 'The inside of a seed',
			file: 'seed-with-her',
			alt: 'A ribbed oval split down the middle with a small plant growing inside, below five round forms, on ochre'
		},
		{
			title: 'Growing old',
			file: 'age-with-her',
			alt: 'A large pale disc of thinning rings with loose petals and two dark discs, on dusty red'
		}
	];
</script>

<Seo
	title="The Eleventh Largest | FRIFORM"
	description="Teaching an open-source image model to paint after Hilma af Klint, and showing how it learned."
	path="/work/the-eleventh-largest"
/>

{#snippet painting(file: string, alt: string)}
	<img class="art" src="{folder}/{file}.webp" width="768" height="1024" loading="lazy" {alt} />
{/snippet}

<div class="eleventh">
	<div class="room">
		<div class="words">
			<h1>The Eleventh Largest</h1>
			<p>Teaching an image model to paint after Hilma af Klint</p>
		</div>
		<figure>
			<img
				class="art"
				src="{folder}/voices-with-her.webp"
				width="768"
				height="1024"
				fetchpriority="high"
				alt="A large yellow spiral and three blue spirals winding into an open blue and pink flower, on cream"
			/>
			<figcaption class="label">
				<i>Two voices becoming one</i>, 2026. Made by our model, not by the artist.
			</figcaption>
		</figure>
	</div>

	<section class="ask">
		<h2>
			How close can a model get to Hilma af Klint by learning only from the early abstract art
			around her?
		</h2>
		<div>
			<p class="lead">
				In 1907 the Swedish artist Hilma af Klint painted <i>The Ten Largest</i>, ten enormous
				pictures about the stages of life. They are full of spirals, petals and discs.
			</p>
			<p class="lead">
				They belong to the beginnings of <b>abstract art</b>. Many of its pioneers, like Kandinsky
				and Mondrian, were drawn to <b>Theosophy</b>, a spiritual movement that searched for a
				hidden order behind the visible world. Could their work lead a model to hers? We tried to
				make an eleventh.
			</p>
		</div>
	</section>

	<section>
		<div class="top">
			<h2>One prompt, three models</h2>
			<p class="lead">
				We gave the exact same prompt to three versions of one image model. The only difference
				between them is what they had studied. The prompt never mentions her name.
			</p>
		</div>
		<figure class="prompt">
			<blockquote>
				“A white disc and a dark disc joined by long curved lines, with rows of small ovals below,
				flat shapes on a plain deep blue background.”
			</blockquote>
			<figcaption class="label">The prompt</figcaption>
		</figure>
		<div class="trio">
			{#each models as model (model.name)}
				<figure>
					<h3>{model.name}</h3>
					{@render painting(model.file, model.alt)}
					<figcaption class="label">{model.about}</figcaption>
				</figure>
			{/each}
		</div>
	</section>

	<Learning />
	<Growth />

	<section>
		<h2 class="six">Six ideas, painted by the model that studied her</h2>
		<div class="hang">
			<!-- All six were painted with the same seed, as was the opening painting -->
			{#each paintings as p (p.file)}
				<figure>
					{@render painting(p.file, p.alt)}
					<figcaption class="label"><b>{p.title}</b>2026</figcaption>
				</figure>
			{/each}
		</div>
	</section>

	<Collection />

	<section class="notes">
		<div>
			<h3>What we measured</h3>
			<p>
				A computer compared twelve pictures from each model with three of her paintings that no
				model had studied. The model without her came closer than the untouched one in 6 of 12. The
				model with her came closer than the one without in 12 of 12.
			</p>
			<p>
				That measures how alike pictures look, not who influenced whom, and twelve pictures is a
				small test.
			</p>
			<p>
				The model we started from may have seen her work before. But when we asked it for a painting
				by Hilma af Klint, by name, it painted nothing like hers.
			</p>
		</div>
		<div>
			<h3>About the project</h3>
			<p>
				Made with FLUX.2 klein, an open-source image model, and trained on a MacBook Pro.
			</p>
			<p>
				The pictures labeled 2026 are made by a model. They are not works by Hilma af Klint, and the
				project has no connection to the Hilma af Klint Foundation.
			</p>
		</div>
	</section>
</div>

<div class="border-t border-dark/15">
	<div class="container mx-auto px-4 py-10 flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
		<p class="max-w-prose text-pretty">
			The Eleventh Largest is a noncommercial research project by Friform, made in 2026.
		</p>
		<!-- The Work page lives at /work/, and resolve() has no form with the trailing slash -->
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a href={`${resolve('/work')}/`} class="font-bold underline underline-offset-4 shrink-0">All projects</a>
	</div>
</div>

<style>
	/* The opening: one painting as large as the screen allows, under the clear header */
	.room {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		column-gap: clamp(20px, 3vw, 56px);
		align-items: end;
		min-height: 100svh;
		margin-top: calc(-1 * var(--header-h));
		padding: calc(var(--header-h) + 4px) var(--gut) 22px;
		background: radial-gradient(75% 85% at 66% 40%, #fff, transparent), #f0f0f0;
	}

	.room figure {
		width: min(75svh - 111px, var(--inner) * 0.6);
	}

	.room .label {
		margin-top: 12px;
		font-size: 14px;
	}

	.words {
		padding-bottom: 30px;
	}

	h1 {
		max-width: 4.7em;
		margin-bottom: 0.24em;
		font-size: clamp(40px, var(--inner) * 0.066, 132px);
	}

	.words p {
		max-width: 15em;
		font-size: clamp(18px, 1.7vw, 28px);
		font-weight: 600;
		line-height: 1.25;
		letter-spacing: -0.015em;
	}

	@media (max-aspect-ratio: 1/1), (max-width: 639px) {
		.room {
			grid-template-columns: minmax(0, 1fr);
			row-gap: 32px;
			align-items: start;
			min-height: 0;
			padding-top: calc(var(--header-h) + 12px);
			padding-bottom: 56px;
		}

		.room figure {
			order: -1;
			width: min(100%, max(75svh - 190px, 300px));
		}

		.words {
			padding: 0;
		}

		h1 {
			max-width: none;
			font-size: clamp(44px, 9.4vw, 96px);
		}

		.words p {
			max-width: none;
			font-size: clamp(20px, 2.6vw, 28px);
		}
	}

	.ask {
		display: grid;
		grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
		gap: var(--gap);
		align-items: end;
		background: var(--yellow);
	}

	.prompt {
		margin-bottom: clamp(48px, 6vw, 96px);
	}

	.prompt blockquote {
		max-width: 21em;
		font-size: clamp(28px, 3.9vw, 60px);
		font-weight: 500;
		line-height: 1.14;
		letter-spacing: -0.03em;
		text-wrap: pretty;
	}

	.prompt figcaption {
		margin-top: 18px;
	}

	.trio {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(20px, 4vw, 64px);
	}

	.trio h3 {
		margin-bottom: 18px;
		font-size: clamp(20px, 1.9vw, 28px);
	}

	.trio .label {
		margin-top: 20px;
	}

	.six {
		max-width: 15em;
		margin-bottom: clamp(40px, 6vw, 96px);
	}

	.hang {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(56px, 6vw, 104px) clamp(24px, 6vw, 104px);
	}

	.hang .label {
		margin-top: 20px;
	}

	.notes {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 48px var(--gap);
	}

	.notes h3 {
		margin-bottom: 0.6em;
		font-size: clamp(22px, 1.9vw, 28px);
	}

	.notes p + p {
		margin-top: 0.8em;
	}

	@media (max-width: 860px) {
		.ask,
		.notes {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 700px) {
		.hang {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 640px) {
		.trio {
			grid-template-columns: minmax(0, 1fr);
			gap: 48px;
		}
	}
</style>

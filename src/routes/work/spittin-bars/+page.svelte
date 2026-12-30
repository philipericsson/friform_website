<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '#lib/Seo.svelte';
	import Compare from '#lib/finetuning/Compare.svelte';
	import NextWord from '#lib/finetuning/NextWord.svelte';
	import Photo from '#lib/finetuning/Photo.svelte';
	import Records from '#lib/finetuning/Records.svelte';
	import Strings from '#lib/finetuning/Strings.svelte';
	import '#lib/finetuning/show.css';

	const parts = [
		{
			name: '410 million numbers',
			text: 'Pythia-410M comes from EleutherAI, a nonprofit AI lab. It is tiny next to today’s chatbots, which makes it easy to retrain and study.'
		},
		{
			name: 'A custom dataset',
			text: 'Full lyrics, one song per line, split into tokens the model can read. Nine tenths went to training. The rest was held back as a test.'
		},
		{
			name: 'Three passes, tiny steps',
			text: 'A learning rate of 0.00002 kept every nudge small, so the new habit did not wipe out the English underneath.'
		},
		{
			name: 'Trained on a MacBook Pro',
			text: 'People expect LLM work to need a room full of Nvidia GPUs. With a small model and a carefully prepared dataset, a laptop was enough, running Hugging Face’s Transformers library.'
		},
		{
			name: 'What it picked up',
			text: 'The shape of a lyric. Short lines, a capital where each one starts, and hardly any full stops.'
		},
		{
			name: 'What it did not',
			text: 'Songwriting. Its score on the held-back songs slipped a little with every pass, a sign that 29 songs are enough for a style and too few for more.'
		}
	];

	const sides = [
		{
			name: 'Side A',
			tracks: [
				{ name: 'It guesses the next word', href: '#guess' },
				{ name: 'It learns from examples', href: '#learn' }
			]
		},
		{
			name: 'Side B',
			tracks: [
				{ name: 'Same opening, different ending', href: '#compare' },
				{ name: 'What it took to build', href: '#build' }
			]
		}
	];
</script>

<Seo
	title="Spittin’ Bars | FRIFORM"
	description="Spittin’ Bars asks whether rhythm, creativity and a sense of deeper meaning are uniquely human. An open-source language model, finetuned on 29 songs to write lyrics, taken apart so you can judge."
	path="/work/spittin-bars"
	preview="/link-previews/spittin-bars.jpg"
	previewAlt="Spittin’ Bars, under New York’s 52nd Street at night seen through the bars of a sound meter"
/>

<div class="bars">
	<Strings>
		{#snippet title()}<h1>SPITTIN’ BARS.</h1>{/snippet}
	</Strings>

	<section class="block pair">
		<div>
			<p class="question">Is rhythm, creativity and a sense of deeper meaning uniquely human?</p>
			<p class="text mt-6">
				To find out, Spittin’ Bars taught Pythia, an open-source language model with 410 million numbers
				inside, to write song lyrics from a custom dataset of 29 songs. Language models are often called black
				boxes. This page opens one, so you can play with each part and judge for yourself.
			</p>
		</div>
		<div class="grid gap-8">
			{#each sides as side (side.name)}
				<div>
					<h2 class="side">{side.name}</h2>
					<ol>
						{#each side.tracks as track, i (track.href)}
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- a place on this page -->
							<li><a href={track.href}><span aria-hidden="true">{i + 1}</span>{track.name}</a></li>
						{/each}
					</ol>
				</div>
			{/each}
		</div>
	</section>

	<section id="guess" class="block sky">
		<div class="pair">
			<h2>It guesses the next word</h2>
			<div class="text">
				<p>
					That is all a language model does. It looks at the words so far, gives every possible next word a
					chance, picks one and starts again.
				</p>
				<p>
					This small one really runs, here in your browser. It has read a single book,
					<cite>Alice’s Adventures in Wonderland</cite>. Pick a word and it guesses again.
				</p>

			</div>
		</div>
		<NextWord />
	</section>

	<div class="band">
		<Photo
			file="record-shop"
			alt="Shelves packed with records in the Commodore Record Shop, New York, 1947"
			paper="var(--yellow)"
		/>
	</div>

	<section id="learn" class="block yellow">
		<Records>
			<h2>It learns from examples</h2>
			<div class="text mt-7">
				<p>
					To teach a model lyrics, you show it lyrics. The custom dataset holds 29 songs and 9,984 words,
					picked for variety, from reggae to country to drill.
				</p>
				<p>
					That sounds like very little. But Pythia already knew English, from
					300 billion tokens, or pieces of words, of earlier training. The songs only had to teach it a style.
				</p>
				<p>
					Flip through them. The lyrics belong to their writers, so you will find the songs here and not the
					words.
				</p>

			</div>
		</Records>
	</section>

	<div class="band tall">
		<Photo
			file="dancers"
			alt="Couples dancing in a juke joint outside Clarksdale, Mississippi, 1939"
			paper="var(--grey)"
			position="center 12%"
		/>
	</div>

	<section id="compare" class="dark">
		<div class="block pair">
			<h2>Same opening, different ending</h2>
			<div class="text">
				<p>
					Finetuning nudges the model’s numbers until the songs feel more likely. Like tuning a guitar,
					nothing gets rebuilt. This is Pythia before and after, given the same openings.
				</p>
				<p>
					The model gives every possible next word a chance, then rolls weighted dice, so the word it
					picks is not always the favorite.
				</p>
			</div>
		</div>
		<Compare />
	</section>

	<div class="band">
		<Photo
			file="52nd-street-by-day"
			alt="52nd Street in daylight, New York, 1948"
			paper="var(--card)"
		/>
	</div>

	<section id="build" class="block">
		<div class="pair">
			<h2>What it took to build</h2>
			<div class="text">
				<p>
					A small open-source model, a dataset made for the job, and a laptop. The same
					recipe can teach a model the style of contracts, product copy or support replies.
				</p>

			</div>
		</div>
		<!-- Set like the notes on the back of a record sleeve -->
		<div class="notes">
			{#each parts as part (part.name)}
				<div>
					<h3>{part.name}.</h3>
					<p>{part.text}</p>
				</div>
			{/each}
		</div>
	</section>

	<div class="end">
		<p class="max-w-prose text-pretty">
			Spittin’ Bars began as a research paper at Cornell University in 2023. Photographs, about 1890 to
			1948, from the Library of Congress, by William P. Gottlieb, Jack Delano, Marion Post Wolcott,
			Russell Lee, Andreas Feininger, Alfred T. Palmer, John Collier and others.
		</p>
		<!-- The Work page lives at /work/, and resolve() has no form with the trailing slash -->
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a href={`${resolve('/work')}/`} class="font-bold underline underline-offset-4 shrink-0">All projects</a>
	</div>
</div>

<style>
	h1 {
		margin-left: -0.05em;
		font-size: calc(var(--inner) * 0.143);
		font-weight: 800;
		letter-spacing: -0.055em;
		line-height: 0.92;
		white-space: nowrap;
	}

	.block {
		padding: var(--space) var(--gut);
	}

	.question {
		max-width: 15em;
		font-size: clamp(28px, 3vw, 42px);
		font-weight: 700;
		letter-spacing: -0.025em;
		line-height: 1.15;
		text-wrap: balance;
	}

	.side {
		margin-bottom: 0.5rem;
		font-size: inherit;
		font-weight: 700;
		letter-spacing: normal;
		line-height: inherit;
	}

	li a {
		display: flex;
		gap: 1.25rem;
		padding-block: 0.8125rem;
		border-top: 1px solid var(--ink);
		line-height: 1.5;
	}

	li a:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}

	li span {
		width: 1em;
	}

	.sky {
		background: var(--sky);
	}

	.yellow {
		padding-bottom: 0;
		background: var(--yellow);
	}

	.dark {
		background: var(--ink);
		color: var(--on);
	}

	.dark .block {
		padding-bottom: 0;
	}

	.band {
		height: clamp(170px, 26vw, 460px);
	}

	.tall {
		height: clamp(170px, 34vw, 620px);
	}

	.notes {
		columns: 3 280px;
		column-gap: clamp(32px, 4vw, 56px);
		margin-top: clamp(40px, 5vw, 64px);
		padding-top: 1.75rem;
		border-top: 2px solid var(--ink);
		font-size: 1rem;
	}

	.notes > div {
		margin-bottom: 1.375rem;
		break-inside: avoid;
	}

	h3 {
		font-weight: 700;
	}

	.end {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem 2.5rem;
		padding: 2.5rem var(--gut);
		border-top: 1px solid var(--ink);
		font-size: 1rem;
		line-height: 1.5;
	}
</style>

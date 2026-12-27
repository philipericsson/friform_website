<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Snippet } from 'svelte';
	import Seo from '#lib/Seo.svelte';
	import BlackBox from '#lib/finetuning/BlackBox.svelte';
	import Compare from '#lib/finetuning/Compare.svelte';
	import NextWord from '#lib/finetuning/NextWord.svelte';
	import Records from '#lib/finetuning/Records.svelte';

	// The question the research project asked, answered one part at a time
	const verdicts = [
		{
			name: 'Rhythm',
			answer: 'Mostly, yes.',
			text: 'Its lines got short and started with capitals, like a lyric. Given reggae humming, it kept a steadier beat than the untouched model.'
		},
		{
			name: 'Creativity',
			answer: 'Something like it.',
			text: 'Given the start of Hotel California, it wrote new lines that are not in the song. Given 99 Problems, a song it never saw, it still answered with a lyric.'
		},
		{
			name: 'Deeper meaning',
			answer: 'Not yet.',
			text: 'Lyrics lean on what they leave unsaid: North Long Beach in Norf Norf, a teen magazine in Juicy, the story under the list of cities in Lost. The model sees rare words, not what they stand for.'
		}
	];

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
</script>

<Seo
	title="LLM Finetuning | FRIFORM"
	description="Is rhythm, creativity and a sense of deeper meaning uniquely human? An open-source language model, finetuned on 29 songs to write lyrics, taken apart so you can judge."
	path="/work/llm-finetuning"
/>

{#snippet story(heading: string, body: Snippet)}
	<div class="container mx-auto px-4 py-16 md:py-28 grid md:grid-cols-2 gap-x-8 gap-y-6">
		<h2 class="heading text-balance">{heading}</h2>
		<div class="space-y-5 text-lg md:text-xl leading-relaxed md:leading-relaxed text-pretty">
			{@render body()}
		</div>
	</div>
{/snippet}

<BlackBox />

<section class="bg-gray">
	<div class="container mx-auto px-4 pt-16 pb-16 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-x-8 gap-y-6">
		<h1 class="display">LLM<br />FINETUNING.</h1>
		<div>
			<p class="text-2xl md:text-[2rem] leading-snug md:leading-[1.31] font-semibold tracking-[-0.02em] text-balance">
				Is rhythm, creativity and a sense of deeper meaning uniquely human?
			</p>
			<p class="mt-6 text-pretty text-lg md:text-xl leading-relaxed md:leading-relaxed">
				To find out, Pythia, an open-source language model with 410 million numbers inside, was taught
				to write song lyrics from a custom dataset of 29 songs. Language models are often called black
				boxes. This page opens one, so you can play with each part and judge for yourself.
			</p>
		</div>
	</div>
</section>

<section>
	{#snippet guess()}
		<p>
			That is all a language model does. It looks at the words so far, gives every possible next word a
			chance, picks one and starts again.
		</p>
		<p>
			This small one really runs, here in your browser. It has read a single book,
			<cite>Alice’s Adventures in Wonderland</cite>. Pick a word and it guesses again.
		</p>
	{/snippet}
	{@render story('It guesses the next word', guess)}
	<NextWord />
</section>

<section>
	{#snippet learn()}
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
	{/snippet}
	{@render story('It learns from examples', learn)}
	<Records />
</section>

<section>
	{#snippet compare()}
		<p>
			Finetuning nudges the model’s numbers until the songs feel more likely. Like tuning a guitar,
			nothing gets rebuilt. This is Pythia before and after, given the same openings.
		</p>
		<p>
			The replies are real, cut off at 40 tokens, about 30 words. The only change is a line break where
			the finetuned model used a capital to start a new line.
		</p>
		<p>
			Orange marks the word it picked. The model rolls weighted dice, so that is not always the favorite.
		</p>
	{/snippet}
	{@render story('Same opening, different ending', compare)}
	<Compare />
</section>

<section>
	{#snippet creative()}
		<p>
			The project set out to ask whether rhythm, creativity and a sense of deeper meaning are uniquely
			human. Measured against those three, the finetuned model got further on some than others.
		</p>
	{/snippet}
	{@render story('So, is it creative?', creative)}
	<div class="container mx-auto px-4 grid md:grid-cols-3 gap-x-8 gap-y-10">
		{#each verdicts as verdict (verdict.name)}
			<div class="border-t-2 border-dark pt-5">
				<h3 class="text-2xl font-bold tracking-[-0.02em] leading-tight">{verdict.name}</h3>
				<p class="text-2xl font-bold tracking-[-0.02em] leading-tight mb-3 opacity-60">{verdict.answer}</p>
				<p class="text-lg leading-relaxed text-pretty">{verdict.text}</p>
			</div>
		{/each}
	</div>
	<div class="container mx-auto px-4 py-16 md:py-28 grid md:grid-cols-2 gap-x-8 gap-y-6">
		<div class="md:col-start-2 space-y-5 text-lg md:text-xl leading-relaxed md:leading-relaxed text-pretty">
			<p>
				The paper leaves the question open. Part of what draws people to art is that it is a matter of
				interpretation, and art comes from unlikely places: euphoria, misery, monotony, and perhaps even
				statistical models inside an aluminum box.
			</p>
			<blockquote class="text-2xl md:text-[2rem] leading-snug md:leading-[1.31] font-semibold tracking-[-0.02em] text-balance">
				“The question is not what you look at, but what you see.”
				<footer class="mt-3 text-lg md:text-xl font-normal tracking-normal">Henry David Thoreau</footer>
			</blockquote>
		</div>
	</div>
</section>

<section class="bg-gray">
	{#snippet build()}
		<p>
			A small open-source model, a dataset made for the job, and a laptop. The same
			recipe can teach a model the style of contracts, product copy or support replies.
		</p>
	{/snippet}
	{@render story('What it took to build', build)}
	<div class="container mx-auto px-4 pb-16 md:pb-28 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 md:gap-y-14">
		{#each parts as part (part.name)}
			<div class="border-t-2 border-dark pt-5">
				<h3 class="text-2xl font-bold tracking-[-0.02em] leading-tight mb-3">{part.name}</h3>
				<p class="text-lg leading-relaxed text-pretty">{part.text}</p>
			</div>
		{/each}
	</div>
</section>

<div class="container mx-auto px-4 py-10 flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
	<p class="max-w-prose text-pretty">
		From a research project at Cornell University in 2023.
	</p>
	<!-- The Work page lives at /work/, and resolve() has no form with the trailing slash -->
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a href={`${resolve('/work')}/`} class="font-bold underline underline-offset-4 shrink-0">All projects</a>
</div>

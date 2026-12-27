<script lang="ts">
	// The next-word game. The model behind it runs in the visitor's browser.
	import { onMount } from 'svelte';
	import Choices from './Choices.svelte';
	import Pill from './Pill.svelte';
	import { SKY } from './colors';
	import { nameOf, pick, readBook, write, type Book } from './words';

	const STARTS = ['Alice was', 'The Queen', 'I am', 'Down the'];
	const LONGEST = 14;

	let book = $state.raw<Book>();
	let failed = $state(false);
	let start = $state(0);
	let added = $state<string[]>([]);
	let writing = $state(false);
	let chosen = $state<string>();
	let timer: ReturnType<typeof setTimeout> | undefined;

	const opening = $derived(book ? book.read(STARTS[start]) : []);
	const chances = $derived(book ? book.next([...opening, ...added]) : []);
	const top = $derived(chances.slice(0, 5));
	const sentence = $derived(write([...opening, ...added]).slice(STARTS[start].length));

	onMount(() => {
		import('./alice.json').then(
			({ default: paragraphs }) => (book = readBook(paragraphs)),
			() => (failed = true)
		);
		return () => clearTimeout(timer);
	});

	function stop() {
		clearTimeout(timer);
		writing = false;
		chosen = undefined;
	}

	function begin(i: number) {
		stop();
		start = i;
		added = [];
	}

	function add(word: string) {
		stop();
		if (added.length >= LONGEST) added = [];
		added.push(word);
	}

	function step() {
		const word = pick(chances);
		chosen = word;
		timer = setTimeout(() => {
			added.push(word);
			chosen = undefined;
			if (added.length >= LONGEST) stop();
			else timer = setTimeout(step, 360);
		}, 260);
	}

	function toggleWriting() {
		if (writing) return stop();
		if (added.length >= LONGEST) added = [];
		writing = true;
		step();
	}

	const percent = (p: number) => (p < 0.01 ? 'under 1%' : `${Math.round(p * 100)}%`);
</script>

<div style:background={SKY}>
	<div class="container mx-auto px-4 py-10 md:py-20 text-black">
		<Choices label="Start with">
			{#each STARTS as text, i (text)}
				<Pill pressed={start === i} onclick={() => begin(i)}>{text}</Pill>
			{/each}
		</Choices>

		<p class="sentence" aria-live={writing ? 'off' : 'polite'}>
			{STARTS[start]}<b>{sentence}</b><i></i>
		</p>

		<div class="odds">
			{#if failed}
				<p>The small model could not load. Please reload the page.</p>
			{:else}
				{#each top as [word, p], i (i)}
					<button
						type="button"
						class={{ chosen: word === chosen }}
						style:--share={(p / top[0][1]) * 0.74 + 0.02}
						onclick={() => add(word)}
					>
						<span>{nameOf(word)}</span><span>{percent(p)}</span>
					</button>
				{/each}
			{/if}
		</div>

		<div class="flex flex-wrap gap-2">
			<Pill solid disabled={!book} onclick={toggleWriting}>{writing ? 'Stop' : 'Let it write'}</Pill>
			<Pill
				disabled={!added.length}
				onclick={() => {
					stop();
					added.pop();
				}}>Undo</Pill
			>
		</div>
	</div>
</div>

<style>
	.sentence {
		min-height: 4.48em;
		margin-block: clamp(1.5rem, 3.5vw, 2.75rem);
		font-size: clamp(1.5rem, 7.4vw, 1.875rem);
		font-weight: 700;
		font-optical-sizing: none;
		line-height: 1.12;
		letter-spacing: -0.035em;
		overflow-wrap: anywhere;
	}

	b {
		font-weight: inherit;
		box-shadow: inset 0 -0.12em #fff;
	}

	i {
		display: inline-block;
		width: 1.4em;
		height: 0.09em;
		margin-left: 0.08em;
		background: #000;
	}

	@media (min-width: 768px) {
		.sentence {
			min-height: 2.24em;
			font-size: clamp(2.375rem, 5vw, 4rem);
		}
	}

	.odds {
		display: grid;
		align-content: start;
		gap: 6px;
		min-height: 304px;
		margin-bottom: 1.75rem;
	}

	button {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 56px;
		padding-inline: 1.125rem;
		overflow: hidden;
		background: rgb(255 255 255 / 0.3);
		font-size: 1.3125rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		text-align: left;
	}

	button::before {
		content: '';
		position: absolute;
		inset: 0;
		background: #fff;
		transform: scaleX(var(--share));
		transform-origin: left;
		transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	.chosen::before {
		background: #fb9412;
	}

	@media (hover: hover) {
		button:hover::before {
			background: #fb9412;
		}
	}

	button:focus-visible {
		outline: 3px solid #000;
		outline-offset: 2px;
	}

	span {
		position: relative;
	}

	span + span {
		font-size: 1.0625rem;
		font-weight: 500;
		font-variant-numeric: tabular-nums;
	}

	@media (prefers-reduced-motion: reduce) {
		button::before {
			transition: none;
		}
	}
</style>

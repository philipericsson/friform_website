<script lang="ts">
	// The next-word game. The model behind it runs in the visitor's browser.
	import { onMount } from 'svelte';
	import Choices from './Choices.svelte';
	import Pill from './Pill.svelte';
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

	const percent = (p: number) => (p < 0.01 ? '<1%' : `${Math.round(p * 100)}%`);
</script>

<div class="tool">
	<Choices label="Start with">
		{#each STARTS as text, i (text)}
			<Pill pressed={start === i} onclick={() => begin(i)}>{text}</Pill>
		{/each}
	</Choices>

	<p class="sentence" aria-live={writing ? 'off' : 'polite'}>
		{STARTS[start]}{sentence}<i></i>
	</p>

	<div class="odds">
		{#if failed}
			<p class="col-span-full">The small model could not load. Please reload the page.</p>
		{:else}
			{#each top as [word, p], i (i)}
				<button type="button" class={{ chosen: word === chosen }} onclick={() => add(word)}>
					<span class="level">
						<strong>{percent(p)}</strong>
						<span class="meter" style:height="{Math.max(9, (p / Math.max(0.14, top[0][1])) * 210)}px"
						></span>
					</span>
					<span class="word">{nameOf(word)}</span>
				</button>
			{/each}
		{/if}
	</div>

	<div class="flex flex-wrap gap-2">
		<Pill solid disabled={!book} onclick={toggleWriting}>
			<svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true">
				<path d={writing ? 'M1 2h12v12H1z' : 'M1 0v16l13-8z'} />
			</svg>
			{writing ? 'Stop' : 'Let it write'}
		</Pill>
		<Pill
			disabled={!added.length}
			onclick={() => {
				stop();
				added.pop();
			}}>Undo</Pill
		>
	</div>
</div>

<style>
	.tool {
		--ground: var(--sky);
		margin-top: clamp(40px, 5vw, 64px);
	}

	/* Room for the longest sentence, so that nothing below moves while it writes */
	.sentence {
		min-height: 4.4em;
		margin-top: 1.75rem;
		font-size: clamp(32px, 4.6vw, 68px);
		font-weight: 700;
		letter-spacing: -0.04em;
		line-height: 1.1;
		overflow-wrap: anywhere;
	}

	i {
		display: inline-block;
		width: 1.4em;
		height: 0.07em;
		margin-left: 0.2em;
		background: currentColor;
	}

	@media (min-width: 768px) {
		.sentence {
			min-height: 3.3em;
		}
	}

	@media (min-width: 1280px) {
		.sentence {
			min-height: 2.2em;
		}
	}

	.odds {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: clamp(6px, 1.6vw, 24px);
		min-height: 304px;
		margin-block: 1.5rem 2.25rem;
	}

	button {
		display: block;
		align-self: start;
		text-align: left;
	}

	.level {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		height: 250px;
	}

	strong {
		margin-bottom: 0.375rem;
		line-height: 1.2;
		font-variant-numeric: tabular-nums;
	}

	.meter {
		background-color: var(--ink);
	}

	.chosen .meter {
		background-color: var(--red);
	}

	.word {
		display: block;
		margin-top: 0.75rem;
		font-size: clamp(10.5px, 1vw + 8px, 24px);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.3;
	}

	@media (hover: hover) {
		button:hover .meter {
			background-color: var(--red);
		}
	}

	button:focus-visible {
		outline-color: var(--ink);
	}
</style>

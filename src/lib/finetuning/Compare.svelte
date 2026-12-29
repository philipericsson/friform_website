<script lang="ts">
	// The same opening, answered by the model before and after finetuning. It reads as one
	// unit, top to bottom: the prompt both were given, what each wrote, why it started with
	// that word, and the difference. Orange means one thing throughout: the word it picked.
	// Pythia is not a chatbot: the prompt is only the opening words, which it continues.
	import Choices from './Choices.svelte';
	import Pill from './Pill.svelte';
	import { ORANGE, SKY } from './colors';
	import type { Snippet } from 'svelte';
	import { REPLIES, type Reply } from './replies';

	const ALL = 999;
	let current = $state(0);
	// Whole replies are in the page from the start. The typing begins once they are seen.
	let shown = $state(ALL);
	let timer: ReturnType<typeof setInterval> | undefined;
	const reply = $derived(REPLIES[current]);

	function type() {
		clearInterval(timer);
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		shown = 0;
		timer = setInterval(() => {
			if (++shown > 60) {
				shown = ALL;
				clearInterval(timer);
			}
		}, 65);
	}

	// A song line is described in brackets instead of quoted
	const given = (r: Reply) => (r.given ? `[${r.given[0].toUpperCase()}${r.given.slice(1)}]` : r.opening);
	// Shown faded in front of each reply, so it reads as a continuation of the prompt
	const lead = (r: Reply) => (r.given ? '…' : r.opening);

	const keyText = (r: Reply) => `The word it picked. The bars show the odds for ${r.about ?? 'the first word'}.`;

	const percent = (n: number) => (n < 1 ? '<1%' : `${Math.round(n)}%`);

	const words = (text: string, count: number) => (text.match(/\s*\S+/g) ?? []).slice(0, count).join('');

	// The text a choice stands for: ", comma" is ",", "-er, joined on" is "er"
	function token(word: string) {
		if (word === 'new line') return '\n';
		if (word.startsWith('-')) return word.slice(1).split(',')[0];
		return word.split(' ')[0];
	}

	// What has been typed so far, split around the picked word
	function split(r: Reply, when: 'before' | 'after', count: number) {
		const text = r[when];
		const mark = token(r.odds[r.picked[when]].word);
		const plain = (s: string) => s.replaceAll('’', "'");
		const at = Math.max(0, plain(text).indexOf(plain(mark)));
		const typed = words(text, count);
		return {
			start: typed.slice(0, at),
			word: typed.length > at ? typed.slice(at, at + mark.length) : undefined,
			rest: typed.slice(at + mark.length),
			newline: mark === '\n'
		};
	}
	const parts = $derived({ before: split(reply, 'before', shown), after: split(reply, 'after', shown) });

	function whenSeen(node: Element) {
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries[entries.length - 1].isIntersecting) return;
				observer.disconnect();
				type();
			},
			{ threshold: 0.2 }
		);
		observer.observe(node);
		return () => {
			observer.disconnect();
			clearInterval(timer);
		};
	}
</script>

{#snippet step(n: number, label: string)}
	<p class="step"><span aria-hidden="true">{n}</span>{label}</p>
{/snippet}

<!-- Every possible text sits invisibly in the same spot, so the box is always as tall as the
     longest one, at any width. Nothing below moves while a reply types or the opening changes. -->
{#snippet stack(texts: string[], className: string, visible: Snippet)}
	<div class="stack">
		{#each texts as text, i (i)}
			<p class="{className} ghost" aria-hidden="true">{text}</p>
		{/each}
		{@render visible()}
	</div>
{/snippet}

{#snippet typing(when: 'before' | 'after')}
	<p class="wrote">
		<span class="lead">{lead(reply)}</span>{parts[when].start}{#if parts[when].word !== undefined}<mark
				>{#if parts[when].newline}↵{/if}{parts[when].word}</mark
			>{parts[when].rest}{/if}
	</p>
{/snippet}

{#snippet wrote(when: 'before' | 'after')}
	{#snippet visible()}{@render typing(when)}{/snippet}
	{@render stack(REPLIES.map((r) => `${lead(r)}↵${r[when]}`), 'wrote', visible)}
{/snippet}

{#snippet odds(when: 'before' | 'after')}
	<ul>
		<!-- A picked word with tiny odds still gets a sliver of orange you can see -->
		{#each reply.odds as chance, i (i)}
			<li class={{ picked: i === reply.picked[when] }} style:--share={i === reply.picked[when] ? Math.max(chance[when] / 50, 0.04) : chance[when] / 50}
			>
				<span>{chance.word}</span>
				<span>{percent(chance[when])}</span>
			</li>
		{/each}
	</ul>
{/snippet}

<div class="compare" style:--orange={ORANGE} style:--sky={SKY} {@attach whenSeen}>
	<div class="band top">
		<div class="container mx-auto px-4">
			{@render step(1, 'Pick an opening')}
			<Choices label="Openings">
				{#each REPLIES as { opening }, i (opening)}
					<Pill
						pressed={i === current}
						onclick={() => {
							current = i;
							type();
						}}>{opening}</Pill
					>
				{/each}
			</Choices>
			<p class="label">The prompt</p>
			<!-- A cursor after the words, so they read as text waiting to be continued -->
			{#snippet quote()}<p class="quote">{given(reply)}<span class="cursor" aria-hidden="true"></span></p>{/snippet}
			{@render stack(REPLIES.map((r) => `${given(r)} ▌`), 'quote', quote)}
			<p class="note">Both versions got only these words, no instructions. Each one’s job is to guess what comes next.</p>
		</div>
	</div>

	<div class="sides">
		<div class="container mx-auto px-4 grid-2">
			{@render step(2, 'What they wrote')}
			<!-- The headings get their own row, so the replies start level even when one wraps -->
			<h3 class="before">Before finetuning</h3>
			<h3 class="after">After finetuning</h3>
			<div class="side before">{@render wrote('before')}</div>
			<div class="side after">{@render wrote('after')}</div>

			<div class="why">
				{@render step(3, 'Why that word')}
				{#snippet key()}
					<p class="key">
						<span class="swatch" aria-hidden="true"></span>{keyText(reply)}
					</p>
				{/snippet}
				{@render stack(REPLIES.map((r) => `■ ${keyText(r)}`), 'key', key)}
			</div>
			<div class="side before">{@render odds('before')}</div>
			<div class="side after">{@render odds('after')}</div>
		</div>
	</div>

	<div class="band bottom">
		<div class="container mx-auto px-4">
			{@render step(4, 'The difference')}
			{#snippet verdict()}<p class="verdict" aria-live="polite">{reply.verdict}</p>{/snippet}
			{@render stack(REPLIES.map((r) => r.verdict), 'verdict', verdict)}
		</div>
	</div>
</div>

<style>
	.band {
		background: #222;
		color: #fff;
		padding-block: 1.75rem;
	}

	/* Pills turned around for the dark band */
	.top :global(button) {
		--ink: #fff;
		--paper: #222;
	}

	.step {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 0.875rem;
		font-size: 0.875rem;
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.step span {
		display: inline-grid;
		place-items: center;
		width: 1.5rem;
		height: 1.5rem;
		border: 2px solid currentColor;
		border-radius: 50%;
		font-size: 0.75rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.label {
		margin-top: 1.5rem;
		margin-bottom: 0.25rem;
		font-size: 0.875rem;
		opacity: 0.7;
	}

	.quote {
		font-size: 1.375rem;
		font-weight: 600;
		line-height: 1.3;
		letter-spacing: -0.02em;
		text-wrap: balance;
	}

	.cursor {
		display: inline-block;
		width: 0.08em;
		height: 1em;
		margin-left: 0.1em;
		vertical-align: -0.12em;
		background: currentColor;
		animation: blink 1.1s steps(1) infinite;
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	.note {
		max-width: 60ch;
		margin-top: 0.75rem;
		font-size: 0.875rem;
		line-height: 1.45;
		opacity: 0.7;
	}

	/* Two columns at every size, so that a new opening changes both in view */
	.grid-2 {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		column-gap: 1.5rem;
	}

	/* Labels sit in the left column, so their text never crosses from gray into blue */
	.grid-2 > .step,
	.why {
		grid-column: 1;
		position: relative;
		padding-top: 1.5rem;
	}

	.grid-2 > .step {
		margin-bottom: 0;
		padding-bottom: 0.75rem;
	}

	.side {
		position: relative;
		padding-bottom: 1.25rem;
	}

	.grid-2 > .before {
		grid-column: 1;
	}

	.grid-2 > .after {
		grid-column: 2;
	}

	.stack {
		display: grid;
	}

	.stack > * {
		grid-area: 1 / 1;
	}

	.ghost {
		visibility: hidden;
	}

	/* Gray for before and blue for after, each running to the edge of the screen. Rows
	   that span both columns sit on the same split. */
	.sides {
		position: relative;
		z-index: 0;
		overflow: hidden;
		color: #000;
		background: linear-gradient(to right, #f0f0f0 50%, var(--sky) 50%);
	}

	.sides .container {
		position: relative;
	}

	h3 {
		margin-bottom: 0.5rem;
		font-size: 1.125rem;
		font-weight: 700;
		line-height: 1.5rem;
		letter-spacing: -0.02em;
	}

	.wrote {
		font-size: 1.0625rem;
		font-weight: 600;
		font-optical-sizing: none;
		line-height: 1.38;
		letter-spacing: -0.022em;
		overflow-wrap: anywhere;
		white-space: pre-wrap;
	}

	.lead {
		opacity: 0.45;
	}

	mark,
	.swatch {
		background: var(--orange);
		color: inherit;
	}

	mark {
		padding-inline: 0.12em;
		box-decoration-break: clone;
	}

	.why {
		padding-top: 0.5rem;
		padding-bottom: 0.875rem;
	}

	.why .step {
		margin-bottom: 0.5rem;
	}

	.key {
		max-width: 60ch;
		font-size: 0.875rem;
		line-height: 1.45;
	}

	.swatch {
		display: inline-block;
		width: 0.875em;
		height: 0.875em;
		margin-right: 0.375em;
		vertical-align: -0.05em;
	}

	ul {
		display: grid;
		gap: 4px;
	}

	li {
		position: relative;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		height: 28px;
		padding-inline: 0.5rem;
		background: rgb(255 255 255 / 0.35);
		font-size: 0.8125rem;
		font-weight: 700;
		letter-spacing: -0.015em;
	}

	.before li {
		background: rgb(0 0 0 / 0.07);
	}

	li::before {
		content: '';
		position: absolute;
		inset: 0;
		background: #fff;
		transform: scaleX(var(--share));
		transform-origin: left;
		transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	.picked::before {
		background: var(--orange);
	}

	li > * {
		position: relative;
	}

	li > :last-child {
		margin-left: auto;
		font-weight: 500;
		font-variant-numeric: tabular-nums;
	}

	.sides .side:last-child,
	.sides .side:nth-last-child(2) {
		padding-bottom: 2rem;
	}

	.verdict {
		max-width: 60ch;
		font-size: 1.125rem;
		line-height: 1.5;
		text-wrap: pretty;
	}

	@media (min-width: 768px) {
		.band {
			padding-block: 2.5rem;
		}

		.step {
			font-size: 1rem;
		}

		.quote {
			font-size: clamp(1.75rem, 3vw, 2.5rem);
		}

		.note {
			font-size: 1rem;
		}

		.grid-2 {
			column-gap: clamp(3rem, 8vw, 8rem);
		}

		.grid-2 > .step {
			padding-top: 2.5rem;
			padding-bottom: 1.25rem;
		}

		h3 {
			margin-bottom: 1rem;
			font-size: 1.5rem;
			line-height: 2rem;
		}

		.wrote {
			font-size: clamp(1.3125rem, 2.35vw, 1.9375rem);
		}

		.why {
			padding-bottom: 1.25rem;
		}

		.key {
			font-size: 1rem;
		}

		li {
			height: 36px;
			padding-inline: 0.75rem;
			font-size: 1rem;
		}

		.sides .side:last-child,
		.sides .side:nth-last-child(2) {
			padding-bottom: 3rem;
		}

		.verdict {
			font-size: 1.375rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		li::before {
			transition: none;
		}

		.cursor {
			animation: none;
		}
	}
</style>

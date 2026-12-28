<script lang="ts">
	// The same opening, answered by the model before and after finetuning. It reads as one
	// unit, top to bottom: the opening both were given, what each wrote, why it started with
	// that word, and the difference. Orange means one thing throughout: the word it picked.
	import Choices from './Choices.svelte';
	import Pill from './Pill.svelte';
	import { ORANGE, SKY } from './colors';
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

{#snippet wrote(when: 'before' | 'after')}
	<p class="wrote">
		<span class="lead" aria-hidden="true">…</span>{parts[when].start}{#if parts[when].word !== undefined}<mark
				>{#if parts[when].newline}↵{/if}{parts[when].word}</mark
			>{parts[when].rest}{/if}
	</p>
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
			<p class="given">
				<span class="label">Both versions were given</span>
				<span class="quote">{reply.given ? reply.given[0].toUpperCase() + reply.given.slice(1) : `“${reply.opening}”`}</span>
			</p>
		</div>
	</div>

	<div class="sides">
		<div class="container mx-auto px-4 grid-2">
			{@render step(2, 'What they wrote')}
			<div class="side before">
				<h3>Before finetuning</h3>
				{@render wrote('before')}
			</div>
			<div class="side after">
				<h3>After finetuning</h3>
				{@render wrote('after')}
			</div>

			<div class="why">
				{@render step(3, 'Why that word')}
				<p class="key">
					<span class="swatch" aria-hidden="true"></span>The word it picked. The bars show the odds
					for {reply.about ?? 'the first word'}.
				</p>
			</div>
			<div class="side before">{@render odds('before')}</div>
			<div class="side after">{@render odds('after')}</div>
		</div>
	</div>

	<div class="band bottom">
		<div class="container mx-auto px-4">
			{@render step(4, 'The difference')}
			<p class="verdict" aria-live="polite">{reply.verdict}</p>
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

	.given {
		margin-top: 1.5rem;
	}

	.label {
		display: block;
		margin-bottom: 0.25rem;
		font-size: 0.875rem;
		opacity: 0.7;
	}

	.quote {
		display: block;
		font-size: 1.375rem;
		font-weight: 600;
		line-height: 1.3;
		letter-spacing: -0.02em;
		text-wrap: balance;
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

	.side.before {
		grid-column: 1;
	}

	.side.after {
		grid-column: 2;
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
		min-height: 12.5em;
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
		min-height: 4.5em;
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
			min-height: 7.5em;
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
			min-height: 3em;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		li::before {
			transition: none;
		}
	}
</style>

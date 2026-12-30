<script lang="ts">
	// The same opening, answered by the model before and after finetuning. Choose one from the
	// list and both replies write themselves, over the odds each version gave the first word.
	// Yellow means one thing throughout: the word it picked.
	// Pythia is not a chatbot: the opening is only a few words, which it continues.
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

	// Shown faded in front of each reply, so it reads as a continuation. A song line is
	// described in brackets instead of quoted.
	const lead = (r: Reply, text: string) =>
		r.given ? `[${r.given[0].toUpperCase()}${r.given.slice(1)}]${/^[,\s]/.test(text) ? '' : ' '}` : r.opening;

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

{#snippet version(when: 'before' | 'after', name: string)}
	<div class={['side', when]}>
		<div>
			<h3>{name}</h3>
			{#snippet typing()}
				<p class="wrote">
					<span class="lead">{lead(reply, reply[when])}</span>{parts[when].start}{#if parts[when].word !== undefined}<mark
							>{#if parts[when].newline}↵{/if}{parts[when].word}</mark
						>{parts[when].rest}{/if}
				</p>
			{/snippet}
			{@render stack(REPLIES.map((r) => `${lead(r, r[when])}↵${r[when]}`), 'wrote', typing)}
		</div>
		<ul>
			{#each reply.odds as chance, i (i)}
				<li>
					<span class="level">
						<strong>{percent(chance[when])}</strong>
						<span
							class={['meter', { picked: i === reply.picked[when] }]}
							style:height="{Math.max(3, chance[when] * 4.8)}px"
						></span>
					</span>
					<span class="word">{chance.word}</span>
				</li>
			{/each}
		</ul>
	</div>
{/snippet}

<div class="openings" role="group" aria-label="Openings">
	{#each REPLIES as { opening }, i (opening)}
		<button
			type="button"
			aria-pressed={i === current}
			onclick={() => {
				current = i;
				type();
			}}
		>
			<span aria-hidden="true">
				{#if i === current}
					<svg width="12" height="14" viewBox="0 0 14 16" fill="currentColor"><path d="M1 0v16l13-8z" /></svg>
				{:else}{i + 1}{/if}
			</span>
			{opening}
		</button>
	{/each}
</div>

<div class="sides" {@attach whenSeen}>
	{@render version('before', 'Before finetuning')}
	{@render version('after', 'After finetuning')}
</div>

<div class="under">
	{#snippet verdict()}<p class="verdict" aria-live="polite">{reply.verdict}</p>{/snippet}
	{@render stack(REPLIES.map((r) => r.verdict), 'verdict', verdict)}
	<p class="key">
		The meters show the odds for {reply.about ?? 'the first word'}. The highlighted one is the word it
		picked. Both versions got only these words, no instructions. The replies are real, cut off at 40
		tokens, about 30 words. The only change is a line break where the finetuned model used a capital
		to start a new line.
	</p>
</div>

<style>
	.openings {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
		column-gap: clamp(24px, 3vw, 48px);
		padding: clamp(32px, 4vw, 56px) var(--gut) clamp(40px, 5vw, 72px);
	}

	button {
		display: flex;
		align-items: center;
		gap: 1.125rem;
		min-height: 56px;
		border-top: 1px solid currentColor;
		font-size: 1.125rem;
		font-weight: 500;
		text-align: left;
	}

	button > span {
		display: flex;
		justify-content: center;
		width: 1.125rem;
	}

	button[aria-pressed='true'] {
		color: var(--yellow);
		border-color: var(--on);
		font-weight: 700;
	}

	@media (hover: hover) {
		button:hover {
			color: var(--yellow);
			border-color: var(--on);
		}
	}

	.sides {
		display: grid;
	}

	.side {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 2rem;
		min-width: 0;
		padding: clamp(32px, 4.5vw, 64px) var(--gut) clamp(32px, 4vw, 56px);
		background: var(--ground);
	}

	.before {
		--ground: var(--grey);
		color: var(--ink);
	}

	.after {
		--ground: var(--red);
		color: var(--on);
	}

	/* The halves meet in the middle, and their text lines up with the rest of the page */
	@media (min-width: 768px) {
		.sides {
			--gap: clamp(24px, 4vw, 64px);
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		}

		.side {
			--edge: calc(50vw - var(--inner) / 2);
			padding-inline: var(--edge) var(--gap);
		}

		.after {
			padding-inline: var(--gap) var(--edge);
		}
	}

	h3 {
		margin-bottom: 1.25rem;
		font-weight: 700;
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

	.wrote {
		font-size: clamp(21px, 2.5vw, 36px);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.24;
		overflow-wrap: anywhere;
		white-space: pre-wrap;
	}

	.lead {
		opacity: 0.8;
	}

	.after .lead {
		opacity: 0.7;
	}

	mark {
		padding-inline: 0.12em;
		background: var(--yellow);
		color: var(--ink);
		box-decoration-break: clone;
	}

	ul {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 0.75rem;
		max-width: 520px;
	}

	.level {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		height: 156px;
	}

	strong {
		margin-bottom: 0.375rem;
		font-size: 0.9375rem;
		line-height: 1.2;
		font-variant-numeric: tabular-nums;
	}

	.meter {
		background-color: currentColor;
	}

	.picked {
		background-color: var(--yellow);
	}

	.word {
		display: block;
		min-height: 2.6em;
		margin-top: 0.5rem;
		font-size: 0.875rem;
		font-weight: 600;
		line-height: 1.3;
	}

	.under {
		display: grid;
		gap: 1.5rem clamp(40px, 6vw, 96px);
		padding: clamp(32px, 4vw, 56px) var(--gut) clamp(48px, 5vw, 80px);
	}

	@media (min-width: 900px) {
		.under {
			grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
		}
	}

	.verdict {
		max-width: 32em;
		font-size: clamp(19px, 1.7vw, 24px);
		font-weight: 500;
		line-height: 1.45;
		text-wrap: pretty;
	}

	.key {
		font-size: 0.9375rem;
		line-height: 1.55;
	}
</style>

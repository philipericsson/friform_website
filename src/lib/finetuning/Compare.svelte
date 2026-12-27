<script lang="ts">
	// The same opening, answered by the model before and after finetuning
	import Choices from './Choices.svelte';
	import Pill from './Pill.svelte';
	import { ORANGE, SKY } from './colors';
	import { REPLIES } from './replies';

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

	const words = (text: string, count: number) => (text.match(/\s*\S+/g) ?? []).slice(0, count).join('');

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

{#snippet side(title: string, when: 'before' | 'after')}
	<div class="side {when}">
		<h3>{title}</h3>
		<h4>Estimated odds for {reply.about ?? 'the first word'}</h4>
		<ul>
			{#each reply.odds as chance, i (i)}
				<li class={{ picked: i === reply.picked[when] }} style:--share={chance[when] / 50}>
					<span>{chance.word}</span>
					{#if i === reply.picked[when]}<em>picked</em>{/if}
					<span>~{chance[when]}%</span>
				</li>
			{/each}
		</ul>
		<h4>What it wrote</h4>
		<p><span class="opening">{reply.given ? `[${reply.given}]${/^\w/.test(reply[when]) ? ' ' : ''}` : reply.opening}</span>{words(reply[when], shown)}</p>
	</div>
{/snippet}

<div style:--orange={ORANGE} style:--sky={SKY}>
	<div class="container mx-auto px-4 pb-8 md:pb-12">
		<p class="mb-4">Pick an opening</p>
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
	</div>

	<div class="sides" {@attach whenSeen}>
		<div class="container mx-auto px-4 text-black">
			{@render side('Before finetuning', 'before')}
			{@render side('After finetuning', 'after')}
		</div>
	</div>

	<div class="container mx-auto px-4 py-8 md:py-10">
		<p
			class="max-w-[60ch] text-lg md:text-xl leading-relaxed md:leading-relaxed md:min-h-[6rem] text-pretty"
			aria-live="polite"
		>
			{reply.verdict}
		</p>
	</div>
</div>

<style>
	/* Side by side at every size, so that a new opening changes both in view */
	.sides > div {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
	}

	.side {
		position: relative;
		padding-block: 1.5rem 2rem;
	}

	.before {
		padding-right: 0.75rem;
	}

	.after {
		padding-left: 0.75rem;
	}

	/* Each half's color runs to the edge of the screen */
	.side::before {
		content: '';
		position: absolute;
		inset: 0 -50vw;
		z-index: -1;
		background: #f0f0f0;
	}

	.before::before {
		right: 0;
	}

	.after::before {
		left: 0;
		background: var(--sky);
	}

	.sides {
		position: relative;
		z-index: 0;
		overflow: hidden;
	}

	h3 {
		margin-bottom: 0.75rem;
		font-size: 1.125rem;
		font-weight: 700;
		line-height: 1.5rem;
		letter-spacing: -0.02em;
	}

	h4 {
		margin-bottom: 0.5rem;
		font-size: 0.875rem;
		font-weight: 500;
		line-height: 1.25rem;
	}

	ul {
		display: grid;
		gap: 5px;
		margin-bottom: clamp(1.75rem, 3.4vw, 2.75rem);
	}

	li {
		position: relative;
		display: flex;
		align-items: center;
		gap: 0.625rem;
		height: 34px;
		padding-inline: 0.5rem;
		background: rgb(255 255 255 / 0.35);
		font-size: 0.9375rem;
		font-weight: 700;
		letter-spacing: -0.015em;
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

	.before li {
		background: rgb(0 0 0 / 0.07);
	}

	.picked::before {
		background: var(--orange);
	}

	li > * {
		position: relative;
	}

	/* Orange says it on a phone, where there is no room for the word */
	em {
		display: none;
		font-size: 0.9375rem;
		font-style: normal;
		font-weight: 500;
	}

	li > :last-child {
		margin-left: auto;
		font-size: 0.875rem;
		font-weight: 500;
		font-variant-numeric: tabular-nums;
	}

	.side > p {
		min-height: 17.5em;
		font-size: 1.0625rem;
		font-weight: 600;
		font-optical-sizing: none;
		line-height: 1.38;
		letter-spacing: -0.022em;
		overflow-wrap: anywhere;
		white-space: pre-wrap;
	}

	.opening {
		opacity: 0.6;
	}

	@media (min-width: 768px) {
		h3 {
			margin-bottom: 1.25rem;
			font-size: 1.5rem;
			line-height: 2rem;
		}

		h4 {
			margin-bottom: 0.625rem;
			font-size: 1rem;
			line-height: 1.5rem;
		}

		li {
			height: 42px;
			padding-inline: 0.875rem;
			font-size: 1.125rem;
		}

		em {
			display: inline;
		}

		li > :last-child {
			font-size: 1rem;
		}

		.side > p {
			min-height: 0;
			font-size: clamp(1.3125rem, 2.35vw, 1.9375rem);
		}

		.side {
			padding-block: clamp(2rem, 5vw, 4.5rem);
			min-height: 44rem;
		}

		.before {
			padding-right: clamp(1.5rem, 4vw, 4rem);
		}

		.after {
			padding-left: clamp(1.5rem, 4vw, 4rem);
		}

	}

	@media (prefers-reduced-motion: reduce) {
		li::before {
			transition: none;
		}
	}
</style>

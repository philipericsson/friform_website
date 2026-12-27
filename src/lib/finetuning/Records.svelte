<script lang="ts">
	// The dataset as a shelf of records. Choose a sleeve and its record goes on the player.
	import Choices from './Choices.svelte';
	import Disc from './Disc.svelte';
	import Pill from './Pill.svelte';
	import Shine from './Shine.svelte';
	import Sleeve from './Sleeve.svelte';
	import Turntable from './Turntable.svelte';
	import { PINK } from './colors';
	import { SONGS } from './songs';

	const size = (group: string) => SONGS.filter((song) => song.group === group).length;
	const groups = [...new Set(SONGS.map((song) => song.group))].sort((a, b) => size(b) - size(a));

	let group = $state<string>();
	let current = $state(0);
	let out = $state<number[]>([]);
	let shelf: HTMLDivElement;
	const song = $derived(SONGS[current]);

	function filter(next?: string) {
		group = next;
		if (next && song.group !== next) current = SONGS.findIndex((s) => s.group === next);
	}

	function choose(i: number) {
		if (group && SONGS[i].group !== group) group = undefined;
		current = i;
	}
</script>

<div style:background={PINK} style:--pink={PINK}>
	<div class="container mx-auto px-4 py-10 md:py-20 text-black">
		<Choices label="Filter by genre">
			<Pill pressed={!group} onclick={() => filter()}>All {SONGS.length}</Pill>
			{#each groups as name (name)}
				<Pill pressed={group === name} onclick={() => filter(name)}>{name} {size(name)}</Pill>
			{/each}
		</Choices>

		<div class="crate">
			<div class="playing" aria-live="polite">
				<Turntable index={current} bind:out sleeve={(i) => shelf.children[i].firstElementChild as HTMLElement} />
				<div>
					<h3>{song.title}</h3>
					<p>{song.artist}</p>
				</div>
				<p class="note"><b>{song.genre}.</b> {song.note ?? ''}</p>
			</div>
			<div class="shelf" bind:this={shelf}>
				{#each SONGS as { title, artist, group: own }, i (title)}
					<button
						type="button"
						aria-label="{title}, {artist}"
						aria-pressed={i === current}
						class={{ dim: group && own !== group }}
						onclick={() => choose(i)}
					>
						<span class="cover"><Sleeve index={i} /></span>
						{#if !out.includes(i)}<span class="disc"><Disc index={i} /><Shine /></span>{/if}
					</button>
				{/each}
			</div>
		</div>
	</div>
</div>

<style>
	.crate {
		display: grid;
		gap: 1rem;
		margin-top: 1.25rem;
	}

	/* On a phone the player is small, with the title beside it, so that it stays in view
	   while choosing from the sleeves below */
	.playing {
		display: grid;
		grid-template-columns: minmax(0, 11fr) minmax(0, 10fr);
		gap: 0.75rem 1rem;
		align-items: center;
	}

	h3 {
		font-size: 1.375rem;
		font-weight: 700;
		line-height: 1.1;
		letter-spacing: -0.035em;
		text-wrap: balance;
	}

	h3 + p {
		margin-top: 0.25rem;
	}

	.note {
		grid-column: 1 / -1;
		min-height: 4.5em;
	}

	.shelf {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		align-content: start;
		gap: 0.75rem 0.375rem;
	}

	/* The cover leaves room for the record to peek out on the right */
	button {
		position: relative;
		transition: opacity 0.25s;
	}

	.cover {
		position: relative;
		z-index: 1;
		display: block;
		width: 83%;
		box-shadow: 2px 0 3px rgb(0 0 0 / 0.22);
	}

	.disc {
		position: absolute;
		top: 4%;
		left: 23.24%;
		width: 76.36%;
		transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	button:focus-visible {
		outline: none;
	}

	button:focus-visible .cover,
	button[aria-pressed='true'] .cover {
		box-shadow:
			0 0 0 3px var(--pink),
			0 0 0 6px #000;
	}

	.dim {
		opacity: 0.16;
	}

	@media (hover: hover) {
		button:hover .disc {
			transform: translateX(14%);
		}
	}

	@media (max-width: 359px) {
		.shelf {
			grid-template-columns: repeat(5, 1fr);
		}
	}

	@media (min-width: 768px) {
		.playing {
			display: block;
		}

		.note {
			margin-top: 0.75rem;
		}

		.shelf {
			gap: clamp(0.875rem, 1.6vw, 1.375rem) clamp(0.5rem, 1vw, 0.75rem);
		}

		.crate {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
			gap: clamp(1.75rem, 5vw, 4.5rem);
			margin-top: clamp(1.75rem, 4vw, 3rem);
		}

		h3 {
			margin-top: 1.75rem;
			font-size: clamp(1.75rem, 3.2vw, 2.5rem);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		button,
		.disc {
			transition: none;
		}
	}
</style>

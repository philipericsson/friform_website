<script lang="ts">
	// The dataset as a crate of records to flip through
	import Disc from './Disc.svelte';
	import Pill from './Pill.svelte';
	import { PINK } from './colors';
	import { SONGS } from './songs';

	const size = (group: string) => SONGS.filter((song) => song.group === group).length;
	const groups = [...new Set(SONGS.map((song) => song.group))].sort((a, b) => size(b) - size(a));

	let group = $state<string>();
	let current = $state(0);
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
		<div class="flex flex-wrap gap-2" role="group" aria-label="Filter by genre">
			<Pill pressed={!group} onclick={() => filter()}>All {SONGS.length}</Pill>
			{#each groups as name (name)}
				<Pill pressed={group === name} onclick={() => filter(name)}>{name} {size(name)}</Pill>
			{/each}
		</div>

		<div class="crate">
			<div class="playing" aria-live="polite">
				<div class="spin"><Disc index={current} /></div>
				<div>
					<h3>{song.title}</h3>
					<p>{song.artist}</p>
				</div>
				<p class="note"><b>{song.genre}.</b> {song.note ?? ''}</p>
			</div>
			<div class="discs">
				{#each SONGS as { title, artist, group: own }, i (title)}
					<button
						type="button"
						aria-label="{title}, {artist}"
						aria-pressed={i === current}
						class={{ dim: group && own !== group }}
						onclick={() => choose(i)}><Disc index={i} /></button
					>
				{/each}
			</div>
		</div>
	</div>
</div>

<style>
	.crate {
		display: grid;
		gap: 1.75rem;
		margin-top: 1.75rem;
	}

	.playing {
		display: grid;
		grid-template-columns: 112px 1fr;
		gap: 0 1.125rem;
		align-items: center;
	}

	.spin {
		animation: spin 9s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(1turn);
		}
	}

	h3 {
		font-size: 1.5rem;
		font-weight: 700;
		line-height: 1.1;
		letter-spacing: -0.035em;
		text-wrap: balance;
	}

	h3 + p {
		margin-top: 0.5rem;
	}

	.note {
		grid-column: 1 / -1;
		min-height: 6em;
		margin-top: 0.875rem;
	}

	.discs {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		align-content: start;
		gap: clamp(0.5rem, 1.2vw, 1rem);
	}

	button {
		aspect-ratio: 1;
		border-radius: 50%;
		transition:
			transform 0.25s,
			opacity 0.25s;
	}

	button[aria-pressed='true'],
	button:focus-visible {
		outline: none;
		box-shadow:
			0 0 0 3px var(--pink),
			0 0 0 6px #000;
	}

	.dim {
		opacity: 0.16;
	}

	@media (hover: hover) {
		button:hover {
			transform: scale(1.07) rotate(24deg);
		}
	}

	@media (min-width: 768px) {
		.crate {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
			gap: clamp(1.75rem, 5vw, 4.5rem);
			margin-top: clamp(1.75rem, 4vw, 3rem);
		}

		.playing {
			display: block;
		}

		.spin {
			max-width: 440px;
			margin-bottom: 1.75rem;
		}

		h3 {
			font-size: clamp(1.75rem, 3.2vw, 2.5rem);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.spin {
			animation: none;
		}

		button {
			transition: none;
		}
	}
</style>

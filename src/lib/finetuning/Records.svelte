<script lang="ts">
	// The dataset as a crate of records. Choose one and it slides out of its sleeve and plays.
	import type { Snippet } from 'svelte';
	import Photo from './Photo.svelte';
	import Pill from './Pill.svelte';
	import { GENRES } from './colors';
	import { SONGS } from './songs';

	let { children }: { children: Snippet } = $props();

	const SLIDE = 320;
	const groups = [...new Set(SONGS.map((song) => song.group))];

	// The chosen record, and the one whose sleeve is showing. They differ for a moment,
	// while the last record slides back in.
	let current = $state(0);
	let shown = $state(0);
	let out = $state(false);
	let filter = $state<string>();
	let latest = 0;
	let player: HTMLDivElement;
	const song = $derived(SONGS[current]);
	const sleeve = $derived(SONGS[shown]);
	const colors = $derived(GENRES[sleeve.group]);

	const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

	async function choose(i: number) {
		if (i === current) return;
		if (filter && SONGS[i].group !== filter) filter = undefined;
		current = i;
		const turn = ++latest;
		const photo = new Image();
		photo.src = `/images/spittin-bars/${SONGS[i].photo}.webp`;
		const loaded = Promise.race([photo.decode().catch(() => {}), wait(2500)]);
		if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			out = false;
			await wait(SLIDE);
		}
		await loaded;
		if (turn !== latest) return;
		shown = i;
		requestAnimationFrame(() => (out = true));
	}

	// On a narrow screen the player stands above the crate, so bring it back into view
	function pull(i: number) {
		choose(i);
		const { top, bottom } = player.getBoundingClientRect();
		if (bottom < 80 || top > window.innerHeight - 80) {
			const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			player.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' });
		}
	}

	// Steps to the next record, or to the next one in the chosen genre
	function step(by: number) {
		const all = SONGS.map((_, i) => i).filter((i) => !filter || SONGS[i].group === filter);
		choose(all[(all.indexOf(current) + by + all.length) % all.length]);
	}

	function toggleGenre(name: string) {
		filter = filter === name ? undefined : name;
		if (filter && song.group !== filter) choose(SONGS.findIndex((s) => s.group === filter));
	}

	// Records further back look narrower
	const width = (row: number) => 86 + (14 * row) / (SONGS.length + groups.length);

	// Long titles get smaller type, so that the artist always fits below
	function size(title: string) {
		const longest = Math.max(...title.split(' ').map((word) => word.length));
		if (title.length > 28) return 8.6;
		return Math.min(13.5, Math.min(23, 142 / longest) * (title.length > 17 ? 0.74 : 1));
	}

	// The first record waits until it is in view
	function whenSeen(node: HTMLDivElement) {
		player = node;
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries[entries.length - 1].isIntersecting) return;
				out = true;
				observer.disconnect();
			},
			{ threshold: 0.5 }
		);
		observer.observe(node);
		return () => {
			latest++;
			observer.disconnect();
		};
	}
</script>

<div class="columns">
	<div class="playing">
		{@render children()}
		<div class={['player', { out }]} {@attach whenSeen}>
			<div class="record" aria-hidden="true">
				<div class="disc">
					<div class="label" style:background={colors[0]} style:color={colors[1]}></div>
					<div class="hole"></div>
				</div>
				<div class="shine"></div>
			</div>
			<div class="sleeve" style:background={colors[0]} style:color={colors[1]}>
				<div class="photo">
					<Photo
						file={sleeve.photo}
						alt={sleeve.alt}
						paper="color-mix(in srgb, {colors[0]} 30%, #f6f0e2)"
					/>
				</div>
				<div class="name" style:font-size="{size(sleeve.title)}cqw" aria-hidden="true">
					{sleeve.title}
					<small>{sleeve.artist}</small>
				</div>
				<div class="wear"></div>
			</div>
		</div>

		<div class="about">
			<div aria-live="polite">
				<h3>{song.title}</h3>
				<p>{song.artist}</p>
				<p class="note"><strong>{song.genre}.</strong> {song.note ?? ''}</p>
			</div>
			<div class="flex gap-2">
				<Pill aria-label="Previous record" onclick={() => step(-1)}>
					<svg width="20" height="28" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"
						><path d="M3 3h3v14H3zM17 3v14L7 10z" /></svg
					>
				</Pill>
				<Pill aria-label="Next record" onclick={() => step(1)}>
					<svg width="20" height="28" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"
						><path d="M14 3h3v14h-3zM3 3v14l10-7z" /></svg
					>
				</Pill>
			</div>
		</div>
	</div>

	<!-- Seen from the front, with the records nearer the bottom standing nearer to you -->
	<div class="crate">
		{#each groups as name, g (name)}
			<div role="group" aria-label={name}>
				<div class="divider" style:width="{width(SONGS.findIndex((s) => s.group === name) + g)}%">
					<button
						type="button"
						class="tab"
						aria-pressed={filter === name}
						aria-label="Only {name}"
						style:left="{4 + (g % 4) * 22}%"
						onclick={() => toggleGenre(name)}>{name}</button
					>
				</div>
				{#each SONGS as { title, artist, group }, i (title)}
					{#if group === name}
						<button
							type="button"
							class={['spine', { dim: filter && filter !== name }]}
							aria-pressed={i === current}
							style:--ground={GENRES[name][0]}
							style:--text={GENRES[name][1]}
							style:--shade="{[0, 9, 7, 4][i % 4]}%"
							style:--toward={i % 2 ? '#000' : '#fff'}
							style:width="{width(i + g + 1)}%"
							onclick={() => pull(i)}
						>
							<strong>{title}</strong><span>{artist}</span>
						</button>
					{/if}
				{/each}
			</div>
		{/each}
		<div class="front" aria-hidden="true"><i></i></div>
	</div>
</div>

<style>
	.columns {
		display: grid;
		gap: 2rem clamp(40px, 5vw, 80px);
	}

	@media (min-width: 900px) {
		.columns {
			grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		}

		.playing {
			padding-bottom: 4rem;
		}
	}

	.player {
		position: relative;
		max-width: 640px;
		margin-top: clamp(36px, 4vw, 56px);
		aspect-ratio: 1.52;
	}

	.record {
		position: absolute;
		top: 2.5%;
		left: 37%;
		height: 95%;
		aspect-ratio: 1;
		transform: translateX(-56%);
		transition: transform 0.32s cubic-bezier(0.5, 0, 0.7, 0.4);
	}

	.out .record {
		transform: none;
		transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	.record > div,
	.disc > div,
	.wear {
		position: absolute;
		inset: 0;
		border-radius: 50%;
	}

	.record .disc {
		background:
			repeating-radial-gradient(circle closest-side, transparent 0 1.1%, #ffffff12 1.3% 1.5%),
			#1b1715;
		animation: spin 3.6s linear infinite paused;
	}

	.out .disc {
		animation-play-state: running;
	}

	@keyframes spin {
		to {
			transform: rotate(1turn);
		}
	}

	.disc .label {
		inset: 33%;
	}

	.label::before {
		content: '';
		position: absolute;
		inset: 7%;
		border: 1.5px solid;
		border-radius: 50%;
	}

	/* Two printed lines, so that you can see the label turn */
	.label::after {
		content: '';
		position: absolute;
		inset: 27% 30% auto;
		height: 13%;
		border-block: 2px solid;
	}

	.disc .hole {
		inset: 48.7%;
		background: var(--yellow);
	}

	.shine {
		background: conic-gradient(
			from 40deg,
			#fff0 0 4%,
			#ffffff2e 8%,
			#fff0 13% 54%,
			#ffffff2e 58%,
			#fff0 63%
		);
	}

	.sleeve {
		position: absolute;
		inset: 0 auto 0 0;
		aspect-ratio: 1;
		overflow: hidden;
		container-type: inline-size;
	}

	.photo {
		height: 60%;
	}

	.name {
		position: absolute;
		inset: 65% 6% auto;
		font-weight: 800;
		letter-spacing: -0.05em;
		line-height: 0.9;
	}

	small {
		display: block;
		margin-top: 2cqw;
		font-size: max(4cqw, 10px);
		font-weight: 600;
		letter-spacing: -0.01em;
		line-height: 1.2;
	}

	/* The ring a record wears into its sleeve over the years */
	.sleeve .wear {
		inset: 2%;
		background: radial-gradient(
			circle closest-side,
			transparent 88%,
			#fff3 90% 91%,
			transparent 93%
		);
	}

	.about {
		display: flex;
		flex-wrap: wrap;
		align-items: start;
		justify-content: space-between;
		gap: 1.25rem 2.5rem;
		margin-top: 2rem;
	}

	.about > :first-child {
		flex: 1 1 260px;
		min-height: 8.75rem;
	}

	h3 {
		font-size: clamp(24px, 2.4vw, 34px);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}

	.note {
		max-width: 30em;
		margin-top: 0.75rem;
		font-size: 1rem;
		line-height: 1.5;
	}

	.crate {
		align-self: end;
		min-width: 0;
	}

	.divider {
		position: relative;
		height: 9px;
		margin: 25px auto 0;
		background: var(--on);
		box-shadow: 0 -1px 0 var(--ink);
	}

	.tab {
		position: absolute;
		bottom: 100%;
		height: 24px;
		padding-inline: 0.75rem;
		background: var(--on);
		box-shadow:
			0 -1px 0 var(--ink),
			1px 0 0 var(--ink),
			-1px 0 0 var(--ink);
		font-size: 0.8125rem;
		font-weight: 700;
		line-height: 24px;
		white-space: nowrap;
	}

	.spine {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		height: 28px;
		margin-inline: auto;
		padding-inline: 0.75rem;
		background: color-mix(in srgb, var(--ground), var(--toward) var(--shade));
		box-shadow: 0 -1px 0 var(--ink);
		color: var(--text);
		font-size: 0.875rem;
		line-height: 1.2;
		text-align: left;
		white-space: nowrap;
		transition:
			transform 0.15s,
			height 0.2s,
			opacity 0.2s;
	}

	.spine strong {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.spine[aria-pressed='true'] {
		height: 44px;
	}

	.spine[aria-pressed='true'],
	.tab[aria-pressed='true'] {
		background: var(--ink);
		color: var(--on);
	}

	.dim {
		opacity: 0.35;
	}

	.spine:focus-visible,
	.tab:focus-visible {
		position: relative;
		z-index: 1;
		outline-color: var(--ink);
		outline-offset: 0;
	}

	.tab:focus-visible {
		position: absolute;
	}

	@media (hover: hover) {
		.spine:hover {
			transform: translateY(-6px);
		}
	}

	.front {
		display: grid;
		place-items: center;
		height: 88px;
		background: var(--ink);
	}

	i {
		width: 128px;
		height: 30px;
		border-radius: 15px;
		background: var(--yellow);
	}

	@media (prefers-reduced-motion: reduce) {
		.disc {
			animation: none !important;
		}

		.record,
		.out .record,
		.spine {
			transition: none;
		}
	}
</style>

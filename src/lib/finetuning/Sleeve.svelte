<script lang="ts">
	// An invented cover in the genre's colors, always the same for the same song
	import { GENRES } from './colors';
	import { SONGS } from './songs';

	let { index }: { index: number } = $props();

	const cover = $derived.by(() => {
		const [main, second, third] = GENRES[SONGS[index].group];
		let seed = index * 5281 + 77;
		const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
		random();
		return {
			ground: random() > 0.45 ? main : second,
			art: random() > 0.45 ? third : main,
			accent: second,
			kind: Math.floor(random() * 6),
			turn: Math.floor(random() * 4) * 90
		};
	});
	// Art in the color of the ground would vanish
	const art = $derived(cover.art === cover.ground ? cover.accent : cover.art);
</script>

<svg viewBox="0 0 100 100" aria-hidden="true">
	<rect width="100" height="100" fill={cover.ground} />
	<g transform="rotate({cover.turn} 50 50)" fill={art}>
		{#if cover.kind === 0}
			<path d="M50 14a36 36 0 0 1 0 72z" /><path d="M50 26a24 24 0 0 0 0 48z" />
		{:else if cover.kind === 1}
			<path d="M0 0H100L0 100z" /><circle cx="68" cy="68" r="14" />
		{:else if cover.kind === 2}
			<path d="M0 14h100v22H0zM0 48h100v14H0zM0 74h100v7H0z" />
		{:else if cover.kind === 3}
			<path d="M0 100V12a88 88 0 0 1 88 88z" />
			<path d="M0 100V52a48 48 0 0 1 48 48z" fill={cover.ground} />
		{:else if cover.kind === 4}
			<path d="M0 0H50V50H0zM50 50H100V100H50z" /><circle cx="75" cy="25" r="14" /><circle cx="25" cy="75" r="14" />
		{:else}
			<path d="M50 0v50H0a50 50 0 0 1 50-50zM100 50v50H50a50 50 0 0 1 50-50z" />
		{/if}
	</g>
	<rect x=".75" y=".75" width="98.5" height="98.5" fill="none" stroke="#000" stroke-width="1.5" />
</svg>

<style>
	svg {
		display: block;
		width: 100%;
	}
</style>

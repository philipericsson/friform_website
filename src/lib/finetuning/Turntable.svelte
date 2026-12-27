<script lang="ts">
	// A record and its needle. Choosing a record lifts the arm. The old record goes back
	// to its sleeve while the new one slides out of its own, crosses over and lands. Then
	// the needle drops and the record turns.
	import { tick, untrack } from 'svelte';
	import Disc from './Disc.svelte';
	import Shine from './Shine.svelte';

	type Props = {
		index: number;
		/** The sleeve of a song, which its record leaves from and returns to. */
		sleeve: (index: number) => HTMLElement;
		/** Songs whose record is out of its sleeve. */
		out?: number[];
	};
	let { index, sleeve, out = $bindable([]) }: Props = $props();

	const LIFT = 380;
	const TRAVEL = 1350;
	const DROP = 900;

	let player: HTMLDivElement;
	// Neither map is drawn from, so they do not need to be reactive
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const records = new Map<number, HTMLElement>();
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const spins = new Map<number, Animation>();
	let ready = $state(false);
	let down = $state(false);
	let turning = $state(false);
	let latest = 0;

	$effect(() => {
		const next = index;
		if (ready) untrack(() => load(next));
	});

	// A record is always laid out at its place under the needle. These are the moves that
	// put it in its sleeve instead, and just outside the opening. In the sleeve, the part
	// behind the cover is clipped away.
	function places(i: number) {
		const from = player.getBoundingClientRect();
		const cover = sleeve(i).getBoundingClientRect();
		const record = records.get(i)!.offsetWidth;
		const at = (left: number) =>
			`translate(${cover.left - from.left + left * cover.width}px, ${cover.top - from.top + 0.04 * cover.height}px) scale(${(0.92 * cover.width) / record})`;
		return {
			inside: { transform: at(0.28), clipPath: 'inset(0 0 0 78.26%)' },
			outside: { transform: at(1), clipPath: 'inset(0 0 0 0%)' },
			playing: { transform: 'translate(0px, 0px) scale(1)', clipPath: 'inset(0 0 0 0%)' }
		};
	}

	/** Moves a record from wherever it is now. Resolves to false if another move cut in. */
	function move(i: number, frames: Keyframe[], delay: number) {
		const record = records.get(i)!;
		const running = record.getAnimations();
		if (running.length) {
			const { transform, clipPath } = getComputedStyle(record);
			frames = [{ transform, clipPath, easing: frames[0].easing }, ...frames.slice(1)];
			running.forEach((animation) => animation.cancel());
		}
		return record.animate(frames, { duration: TRAVEL, delay, fill: 'both' }).finished.then(
			() => true,
			() => false
		);
	}

	async function putAway(i: number, delay: number) {
		const { inside, outside, playing } = places(i);
		// Unwind the turn on the way, so the record goes in the way it came out
		const disc = records.get(i)!.firstElementChild!;
		const { a, b } = new DOMMatrix(getComputedStyle(disc).transform);
		const angle = (Math.atan2(b, a) * 180) / Math.PI;
		spins.get(i)?.cancel();
		spins.set(
			i,
			disc.animate([{ transform: `rotate(${angle}deg)` }, { transform: 'rotate(0deg)' }], {
				duration: TRAVEL * 0.66,
				delay,
				easing: 'ease-in-out',
				fill: 'both'
			})
		);
		const arrived = await move(
			i,
			[
				{ ...playing, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' },
				{ ...outside, offset: 0.66, easing: 'cubic-bezier(0.4, 0, 0.3, 1)' },
				inside
			],
			delay
		);
		if (arrived) out = out.filter((other) => other !== i);
	}

	async function load(next: number) {
		const turn = ++latest;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			out = [next];
			down = true;
			return;
		}
		const lift = down ? LIFT : 0;
		down = false;
		turning = false;

		const leaving = out.filter((i) => i !== next);
		if (!out.includes(next)) out = [...out, next];
		await tick();
		leaving.forEach((i) => putAway(i, lift));

		spins.get(next)?.cancel();
		const { inside, outside, playing } = places(next);
		const landed = await move(
			next,
			[
				{ ...inside, easing: 'cubic-bezier(0.4, 0, 0.3, 1)' },
				{ ...outside, offset: 0.34, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' },
				playing
			],
			lift + (leaving.length ? 260 : 0)
		);
		if (!landed || turn !== latest) return;
		records.get(next)?.getAnimations().forEach((animation) => animation.cancel());
		down = true;
		setTimeout(() => {
			if (turn === latest) turning = true;
		}, DROP);
	}

	// The first record waits for the picture to scroll into view
	function whenSeen(node: HTMLDivElement) {
		player = node;
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries[entries.length - 1].isIntersecting) return;
				ready = true;
				observer.disconnect();
			},
			{ threshold: 0.6 }
		);
		observer.observe(node);
		return () => {
			latest++;
			observer.disconnect();
		};
	}

	const keep = (i: number) => (node: HTMLElement) => {
		records.set(i, node);
		return () => {
			records.delete(i);
			spins.delete(i);
		};
	};
</script>

<div class="player" aria-hidden="true" {@attach whenSeen}>
	{#each out as i (i)}
		<div class="record" {@attach keep(i)}>
			<div class={['turn', { turning: turning && i === index }]}><Disc index={i} large /></div>
			<Shine />
		</div>
	{/each}
	<svg viewBox="0 0 116 100">
		<g class={['arm', { down }]}>
			<path d="M108 3V63L105 71" fill="none" stroke="#000" stroke-width="2.4" stroke-linejoin="round" />
			<rect x="104.5" width="7" height="8" rx="1" />
			<path d="M106.6 69.4l-4.8-1.8-3.4 9.2 4.8 1.8z" />
			<circle cx="108" cy="14" r="4.5" />
		</g>
	</svg>
</div>

<style>
	.player {
		position: relative;
		z-index: 2;
		aspect-ratio: 116 / 100;
		pointer-events: none;
	}

	.record {
		position: absolute;
		top: 0;
		left: 0;
		width: 86.2%;
		transform-origin: 0 0;
		will-change: transform;
	}

	.turn {
		animation: turn 3.6s linear infinite paused;
	}

	.turning {
		animation-play-state: running;
	}

	@keyframes turn {
		to {
			transform: rotate(1turn);
		}
	}

	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.arm {
		transform-origin: 108px 14px;
		transition: transform 0.42s cubic-bezier(0.4, 0, 0.6, 1);
	}

	.down {
		transform: rotate(21deg);
		transition: transform 0.9s cubic-bezier(0.45, 0, 0.2, 1);
	}

	@media (prefers-reduced-motion: reduce) {
		.turn {
			animation: none;
		}

		.arm,
		.down {
			transition: none;
		}
	}
</style>

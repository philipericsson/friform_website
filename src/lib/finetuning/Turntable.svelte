<script lang="ts">
	// A record and its needle. A new record lifts the arm, takes its place, and starts to
	// turn once the needle has landed.
	import Disc from './Disc.svelte';

	let { index }: { index: number } = $props();

	// The first record waits for the picture to scroll into view
	let ready = $state(false);
	// svelte-ignore state_referenced_locally
	let playing = $state(index);
	let down = $state(false);
	let turning = $state(false);

	$effect(() => {
		const next = index;
		if (!ready) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			playing = next;
			down = true;
			return;
		}
		down = false;
		turning = false;
		const steps = [
			setTimeout(() => (playing = next), 450),
			setTimeout(() => (down = true), 850),
			setTimeout(() => (turning = true), 1750)
		];
		return () => steps.forEach(clearTimeout);
	});

	function whenSeen(node: Element) {
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries[entries.length - 1].isIntersecting) return;
				ready = true;
				observer.disconnect();
			},
			{ threshold: 0.6 }
		);
		observer.observe(node);
		return () => observer.disconnect();
	}
</script>

<div class="player" aria-hidden="true" {@attach whenSeen}>
	{#key playing}
		<div class="record">
			<div class={['turn', { turning }]}><Disc index={playing} /></div>
		</div>
	{/key}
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
		aspect-ratio: 116 / 100;
	}

	.record {
		position: absolute;
		left: 0;
		top: 0;
		width: 86.2%;
		animation: place 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	@keyframes place {
		from {
			opacity: 0;
			transform: scale(1.12);
		}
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
		.record,
		.turn {
			animation: none;
		}

		.arm,
		.down {
			transition: none;
		}
	}
</style>

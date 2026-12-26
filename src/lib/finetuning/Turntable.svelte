<script lang="ts">
	// A record player. A new record lifts the arm, goes on the platter, and starts to
	// turn once the needle has landed.
	import Disc from './Disc.svelte';

	let { index }: { index: number } = $props();

	// The first record waits for the player to scroll into view
	let ready = $state(false);
	// svelte-ignore state_referenced_locally
	let onPlatter = $state(index);
	let down = $state(false);
	let turning = $state(false);

	$effect(() => {
		const next = index;
		if (!ready) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			onPlatter = next;
			down = true;
			return;
		}
		down = false;
		turning = false;
		const steps = [
			setTimeout(() => (onPlatter = next), 450),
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

<div class="deck" aria-hidden="true" {@attach whenSeen}>
	{#key onPlatter}
		<div class="record">
			<div class={['turn', { turning }]}><Disc index={onPlatter} /></div>
		</div>
	{/key}
	<svg viewBox="0 0 116 100">
		<circle cx="102" cy="88" r="4.5" fill="none" stroke="#000" stroke-width="1.2" />
		<circle cx="102" cy="88" r="2" fill={turning ? '#FB9412' : '#000'} />
		<circle cx="102" cy="17" r="8.5" fill="#E2E2E2" stroke="#000" stroke-width="1.2" />
		<g class={['arm', { down }]}>
			<path d="M102 6V66L99 74" fill="none" stroke="#000" stroke-width="2.4" stroke-linejoin="round" />
			<rect x="98.5" y="3" width="7" height="8" rx="1" />
			<path d="M100.6 72.4l-4.8-1.8-3.4 9.2 4.8 1.8z" />
			<path d="M94.6 80.6l-1 2.8" stroke="#FB9412" stroke-width="1.6" />
			<circle cx="102" cy="17" r="3.6" />
		</g>
	</svg>
</div>

<style>
	.deck {
		position: relative;
		aspect-ratio: 116 / 100;
		border-radius: 3.5%;
		background: #fff;
	}

	/* The platter under the record */
	.deck::before {
		content: '';
		position: absolute;
		left: 2.6%;
		top: 5%;
		width: 77.6%;
		aspect-ratio: 1;
		border-radius: 50%;
		background: #dcdcdc;
	}

	.record {
		position: absolute;
		left: 4.3%;
		top: 7%;
		width: 74.1%;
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
		transform-origin: 102px 17px;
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

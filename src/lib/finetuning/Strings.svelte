<script lang="ts">
	// A photograph seen through the bars of a sound meter. The gaps between the bars are
	// strings, which can be plucked with a cursor or a finger.
	import { untrack } from 'svelte';
	import type { Snippet } from 'svelte';

	let { title }: { title: Snippet } = $props();

	type Str = { a: number; t: number; heard: number };
	const NOTES = [0, 3, 5, 7, 10];

	let sound = $state(false);
	let audio: AudioContext | undefined;

	function toggleSound() {
		sound = !sound;
		if (sound) {
			audio ??= new AudioContext();
			audio.resume();
		}
	}

	// One plucked string: a burst of noise that keeps averaging itself into a tone
	function play(position: number) {
		if (!audio || !sound) return;
		const step = Math.round(position * 17);
		const semitones = NOTES[step % 5] + 12 * Math.floor(step / 5);
		const period = Math.round(audio.sampleRate / (110 * 2 ** (semitones / 12)));
		const buffer = audio.createBuffer(1, audio.sampleRate * 1.4, audio.sampleRate);
		const wave = buffer.getChannelData(0);
		for (let i = 0; i < wave.length; i++) {
			wave[i] =
				i <= period ? Math.random() * 2 - 1 : (wave[i - period] + wave[i - period - 1]) * 0.4975;
		}
		const source = audio.createBufferSource();
		const volume = audio.createGain();
		source.buffer = buffer;
		volume.gain.value = 0.16;
		source.connect(volume).connect(audio.destination);
		source.start();
	}

	// The height of each bar at rest
	const level = (i: number) => {
		const wave = 70 + 22 * Math.sin(i * 0.9 + 1) * Math.cos(i * 0.37) + 16 * Math.sin(i * 2.3);
		return Math.max(38, Math.min(100, wave)) / 100;
	};

	function instrument(canvas: HTMLCanvasElement) {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const g = canvas.getContext('2d')!;
		// A wave runs across the strings on arrival, to show that they move
		let strum = !reduced;
		let strings: Str[] = [];
		const photo = new Image();
		photo.src = '/images/spittin-bars/52nd-street-at-night.webp';
		let visible = false;
		let request = 0;
		let last = 0;
		let pointer: number | undefined;

		function draw(now: number) {
			const dt = Math.min(0.05, (now - last) / 1000);
			last = now;
			const ratio = Math.min(window.devicePixelRatio || 1, 2);
			const width = canvas.clientWidth;
			const height = canvas.clientHeight;
			if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
				canvas.width = Math.round(width * ratio);
				canvas.height = Math.round(height * ratio);
			}
			g.setTransform(ratio, 0, 0, ratio, 0, 0);

			const count = width < 700 ? 21 : 40;
			if (strings.length !== count) {
				strings = Array.from({ length: count }, (_, i) => ({
					a: strum ? 9 : 0,
					t: strum ? -0.5 - i * 0.022 : 0,
					heard: 0
				}));
				strum = false;
			}
			let moving = false;

			const gap = width / count;
			const half = Math.min(9, Math.max(3, width * 0.0055)) / 2;
			// How far each string is from its place, halfway down, and how hard it still swings
			const swings = strings.map((string, i) => {
				string.t += dt;
				// A negative time means this string is still waiting for its turn
				const swing = string.t < 0 ? 0 : string.a * Math.exp(-string.t * 1.9);
				if (string.t >= 0 && Math.abs(swing) < 0.25) string.a = 0;
				else moving = true;
				return { bend: swing * Math.cos(string.t * (34 + i * 0.5)), force: Math.abs(swing) };
			});

			g.clearRect(0, 0, width, height);
			if (photo.complete && photo.naturalWidth) {
				g.save();
				g.beginPath();
				for (let i = 0; i < count; i++) {
					const left = i ? swings[i - 1].bend : 0;
					const right = i < count - 1 ? swings[i].bend : 0;
					// A plucked bar jumps up, like the meter on a stereo
					const rest = level(i);
					const tall = rest + (1 - rest) * Math.min(1, swings[i].force / 14);
					const top = height * (1 - tall) * 0.62;
					const bottom = height - height * (1 - tall) * 0.38;
					const curve = (y: number) => 4 * (y / height) * (1 - y / height);
					const STEPS = 10;
					g.moveTo(i * gap + half + left * curve(top), top);
					for (let n = 1; n <= STEPS; n++) {
						const y = top + ((bottom - top) * n) / STEPS;
						g.lineTo(i * gap + half + left * curve(y), y);
					}
					for (let n = STEPS; n >= 0; n--) {
						const y = top + ((bottom - top) * n) / STEPS;
						g.lineTo((i + 1) * gap - half + right * curve(y), y);
					}
					g.closePath();
				}
				g.clip();
				const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
				const w = photo.naturalWidth * scale;
				const h = photo.naturalHeight * scale;
				g.drawImage(photo, (width - w) / 2, (height - h) / 2, w, h);
				g.restore();
			}

			request = moving && visible ? requestAnimationFrame(draw) : 0;
		}

		const wake = () => {
			if (request || !visible) return;
			last = performance.now();
			request = requestAnimationFrame(draw);
		};

		function pluck(i: number, strength: number) {
			const string = strings[i];
			if (!string) return;
			string.a = Math.max(-26, Math.min(26, strength));
			string.t = 0;
			const now = performance.now();
			if (now - string.heard > 120) {
				string.heard = now;
				play(i / strings.length);
			}
			wake();
		}

		function move(event: PointerEvent) {
			const bounds = canvas.getBoundingClientRect();
			const x = event.clientX - bounds.left;
			if (pointer !== undefined) {
				const [from, to] = pointer < x ? [pointer, x] : [x, pointer];
				const speed = x - pointer;
				strings.forEach((_, i) => {
					const at = ((i + 1) * bounds.width) / strings.length;
					if (at > from && at <= to) pluck(i, speed * 0.9 + Math.sign(speed) * 7);
				});
			}
			pointer = x;
		}
		function press(event: PointerEvent) {
			pointer = undefined;
			move(event);
			pluck(Math.floor((pointer! / canvas.clientWidth) * strings.length), 16);
		}
		const leave = () => (pointer = undefined);

		canvas.addEventListener('pointermove', move);
		canvas.addEventListener('pointerdown', press);
		canvas.addEventListener('pointerleave', leave);

		const onscreen = new IntersectionObserver((entries) => {
			visible = entries[entries.length - 1].isIntersecting;
			wake();
		});
		onscreen.observe(canvas);
		photo.addEventListener('load', wake);
		const resized = new ResizeObserver(() => wake());
		resized.observe(canvas);

		return () => {
			cancelAnimationFrame(request);
			onscreen.disconnect();
			resized.disconnect();
			photo.removeEventListener('load', wake);
			canvas.removeEventListener('pointermove', move);
			canvas.removeEventListener('pointerdown', press);
			canvas.removeEventListener('pointerleave', leave);
			audio?.close();
			audio = undefined;
		};
	}
</script>

<section
	class="hero"
	data-clear-header
	aria-label="52nd Street in New York at night in 1948, seen through bars you can play like strings"
>
	<canvas {@attach (canvas) => untrack(() => instrument(canvas))}></canvas>
	<div class="under">
		{@render title()}
		<!-- The label stays the same: aria-pressed says whether sound is on -->
		<button type="button" aria-pressed={sound} onclick={toggleSound}>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor" stroke="none" />
				{#if sound}
					<path d="M16.5 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13" />
				{:else}
					<path d="M17 9.5l5 5M22 9.5l-5 5" />
				{/if}
			</svg>
			Sound
		</button>
	</div>
</section>

<style>
	/* The menu sits on the same yellow */
	.hero {
		margin-top: calc(-1 * var(--header-h));
		padding-top: var(--header-h);
		background: var(--yellow);
	}

	canvas {
		display: block;
		width: 100%;
		/* The strings, the title and the button all fit in one view */
		height: clamp(
			300px,
			min(43vw, 100svh - var(--header-h) - var(--inner) * 0.143 - 9.5rem),
			760px
		);
		touch-action: pan-y;
	}

	.under {
		padding: clamp(18px, 2vw, 32px) var(--gut) clamp(24px, 3vw, 48px);
	}

	button {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		margin-top: clamp(16px, 2vw, 28px);
		padding: 0 1.125rem;
		border: 2px solid var(--ink);
		font-weight: 600;
	}

	svg {
		width: 1.375rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
	}

	button[aria-pressed='true'] {
		background: var(--ink);
		color: var(--on);
	}

	button:focus-visible {
		outline-color: var(--ink);
	}
</style>

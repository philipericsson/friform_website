<script lang="ts">
	// A black box marked LLM. It comes apart into strings over a record, and the
	// strings can be plucked with a cursor or a finger.
	import { untrack } from 'svelte';
	import { ORANGE, PINK, RED, SKY } from './colors';

	type Str = { a: number; t: number; heard: number };
	const RINGS: [number, string][] = [
		[1, '#fff'],
		[0.93, PINK],
		[0.76, '#fff'],
		[0.72, ORANGE],
		[0.5, RED],
		[0.34, '#fff'],
		[0.045, '#000']
	];
	const NOTES = [0, 3, 5, 7, 10];
	const smooth = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));

	let open = $state(false);
	let sound = $state(false);
	let audio: AudioContext | undefined;
	let wake = () => {};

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

	function box(canvas: HTMLCanvasElement) {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const g = canvas.getContext('2d')!;
		let progress = 0;
		let strings: Str[] = [];
		let cover: HTMLCanvasElement | undefined;
		let visible = false;
		let strummed = false;
		let request = 0;
		let last = 0;
		let pointer: number | undefined;

		function paintCover(width: number, height: number) {
			cover = document.createElement('canvas');
			cover.width = Math.round(width);
			cover.height = Math.round(height);
			const c = cover.getContext('2d')!;
			const size = Math.min(width * 0.4, height * 0.72);
			c.fillRect(0, 0, width, height);
			c.fillStyle = '#fff';
			c.textAlign = 'center';
			c.textBaseline = 'middle';
			c.font = `800 ${size}px Inter, sans-serif`;
			c.letterSpacing = `${-size * 0.045}px`;
			c.fillText('LLM', width / 2, height / 2);
		}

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

			const count = width < 700 ? 21 : 45;
			if (strings.length !== count)
				strings = Array.from({ length: count }, () => ({ a: 0, t: 0, heard: 0 }));
			if (!cover || cover.width !== Math.round(width) || cover.height !== Math.round(height))
				paintCover(width, height);

			const goal = open ? 1 : 0;
			progress += Math.sign(goal - progress) * Math.min(Math.abs(goal - progress), dt / 1.9);
			if (reduced) progress = goal;
			let moving = progress !== goal;

			g.fillStyle = SKY;
			g.fillRect(0, 0, width, height);
			const radius = Math.min(width * 0.44, height * 0.46);
			RINGS.forEach(([size, color], i) => {
				g.fillStyle = color;
				g.beginPath();
				const grow = 0.72 + 0.28 * smooth(progress * 1.7 - 0.12 * i);
				g.arc(width / 2, height / 2, radius * size * grow, 0, 7);
				g.fill();
			});

			const gap = width / count;
			strings.forEach((string, i) => {
				const fromMiddle = Math.abs(i + 0.5 - count / 2) / (count / 2);
				const thin = smooth(progress * 1.55 - fromMiddle * 0.55);
				const x = (i + 0.5) * gap;
				const thick = 1.6 + 3.2 * (1 - i / count);
				string.t += dt;
				// A negative time means this string is still waiting for its turn
				const swing = string.t < 0 ? 0 : string.a * Math.exp(-string.t * 1.9);
				if (string.t >= 0 && Math.abs(swing) < 0.25) string.a = 0;
				else moving = true;

				if (thin < 0.999) {
					const slat = (gap + 1) * (1 - thin) + thick * thin;
					const left = Math.max(0, x - slat / 2);
					g.drawImage(cover!, left, 0, slat, cover!.height, left, 0, slat, height);
				} else {
					const bend = swing * Math.cos(string.t * (34 + i * 0.5));
					g.lineWidth = thick;
					g.beginPath();
					g.moveTo(x, -2);
					g.quadraticCurveTo(x + bend * 2, height / 2, x, height + 2);
					g.stroke();
				}
			});

			// Once open, a wave runs across the strings to show that they move
			if (progress === 1 && !strummed && !reduced) {
				strummed = true;
				strings.forEach((string, i) => {
					string.a = 9;
					string.t = -i * 0.022;
				});
				moving = true;
			}
			if (!open) strummed = false;
			request = moving && visible ? requestAnimationFrame(draw) : 0;
		}

		wake = () => {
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
			if (progress === 1 && pointer !== undefined) {
				const [from, to] = pointer < x ? [pointer, x] : [x, pointer];
				const speed = x - pointer;
				strings.forEach((_, i) => {
					const at = ((i + 0.5) * bounds.width) / strings.length;
					if (at > from && at <= to) pluck(i, speed * 0.9 + Math.sign(speed) * 7);
				});
			}
			pointer = x;
		}
		function press(event: PointerEvent) {
			pointer = undefined;
			move(event);
			if (progress === 1) pluck(Math.floor((pointer! / canvas.clientWidth) * strings.length), 16);
		}
		const leave = () => (pointer = undefined);
		const click = () => {
			if (!open) {
				open = true;
				wake();
			}
		};

		canvas.addEventListener('pointermove', move);
		canvas.addEventListener('pointerdown', press);
		canvas.addEventListener('pointerleave', leave);
		canvas.addEventListener('click', click);

		const onscreen = new IntersectionObserver((entries) => {
			visible = entries[entries.length - 1].isIntersecting;
			wake();
		});
		onscreen.observe(canvas);
		const resized = new ResizeObserver(() => wake());
		resized.observe(canvas);
		document.fonts.load('800 100px Inter').then(() => {
			cover = undefined;
			wake();
		});
		const opening = setTimeout(click, reduced ? 0 : 1500);

		return () => {
			clearTimeout(opening);
			cancelAnimationFrame(request);
			onscreen.disconnect();
			resized.disconnect();
			canvas.removeEventListener('pointermove', move);
			canvas.removeEventListener('pointerdown', press);
			canvas.removeEventListener('pointerleave', leave);
			canvas.removeEventListener('click', click);
			audio?.close();
			audio = undefined;
		};
	}
</script>

<section class="hero" aria-label="A black box that opens into strings">
	<canvas {@attach (canvas) => untrack(() => box(canvas))}></canvas>
	<div class="buttons container mx-auto px-4">
		<button
			type="button"
			onclick={() => {
				open = !open;
				wake();
			}}>{open ? 'Close the box' : 'Open the box'}</button
		>
		{#if open}
			<!-- The label stays the same: aria-pressed says whether sound is on -->
			<button type="button" class="sound" aria-pressed={sound} onclick={toggleSound}>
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
		{/if}
	</div>
</section>

<style>
	.hero {
		position: relative;
		height: clamp(440px, calc(100svh - var(--header-h)), 820px);
		overflow: hidden;
		background: #000;
	}

	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		touch-action: pan-y;
	}

	.buttons {
		position: absolute;
		inset: auto 0 clamp(1rem, 3vw, 2rem);
		display: flex;
		gap: 0.5rem;
		pointer-events: none;
	}

	button {
		min-height: 44px;
		padding: 0.5rem 1.25rem;
		border: 2px solid #fff;
		background: #fff;
		color: #000;
		font-size: 1.0625rem;
		font-weight: 600;
		line-height: 1.5rem;
		pointer-events: auto;
	}

	.sound {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	svg {
		width: 1.375rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
	}

	button[aria-pressed='true'] {
		background: #000;
		color: #fff;
	}

	button:focus-visible {
		outline: 3px solid #000;
		outline-offset: 3px;
	}
</style>

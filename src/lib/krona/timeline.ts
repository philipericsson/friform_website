// Small helpers for Krona's looping pictures.
export const YELLOW = '#FFE774';

export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const ease = (x: number) => {
	const k = clamp(x);
	return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
};

type Options = {
	/** Seconds in one loop. */
	length: number;
	/** The moment shown before the loop starts, and with reduced motion on. */
	still: number;
	onframe: (t: number) => void;
};

/** Plays a loop while the picture is on screen. Use it as an attachment. */
export const timeline = ({ length, still, onframe }: Options) => (node: Element) => {
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
	let request = 0;
	let visible = false;
	let last = 0;
	let t = 0;

	function tick(now: number) {
		// A slow frame never skips part of the story.
		t = (t + Math.min((now - last) / 1000, 0.1)) % length;
		last = now;
		onframe(t);
		request = requestAnimationFrame(tick);
	}

	function update() {
		cancelAnimationFrame(request);
		if (reduced.matches) onframe(still);
		else if (visible) {
			last = performance.now();
			request = requestAnimationFrame(tick);
		}
	}

	const observer = new IntersectionObserver(
		(entries) => {
			visible = entries[entries.length - 1].isIntersecting;
			update();
		},
		{ threshold: 0.15 }
	);
	observer.observe(node);
	reduced.addEventListener('change', update);

	return () => {
		cancelAnimationFrame(request);
		observer.disconnect();
		reduced.removeEventListener('change', update);
	};
};

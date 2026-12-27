<!-- Light on a record. It stays put while the record turns under it. -->
<svg viewBox="0 0 100 100" aria-hidden="true">
	<g fill="#fff">
		<path d="M50 50L87.2 16.6A50 50 0 0 1 97.6 34.6z" opacity=".2" />
		<path d="M50 50L91 21.3A50 50 0 0 1 95.3 28.9z" opacity=".22" />
		<path d="M50 50L12.8 83.4A50 50 0 0 1 2.4 65.4z" opacity=".2" />
		<path d="M50 50L9 78.7A50 50 0 0 1 4.7 71.1z" opacity=".22" />
	</g>
</svg>

<style>
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		/* The paper label does not shine */
		mask: radial-gradient(circle closest-side, transparent 33.4%, #000 33.6%);
		mask-size: 100% 100%;
	}
</style>

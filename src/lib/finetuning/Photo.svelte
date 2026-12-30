<script lang="ts">
	// An old photograph printed in dark ink on colored paper. Its box sets the size.
	type Props = { file: string; alt: string; paper: string; position?: string; lazy?: boolean };
	let { file, alt, paper, position = 'center', lazy = true }: Props = $props();
</script>

<div style:background={paper}>
	<img
		src="/images/spittin-bars/{file}.webp"
		{alt}
		loading={lazy ? 'lazy' : 'eager'}
		style:object-position={position}
	/>
</div>

<style>
	div {
		height: 100%;
		isolation: isolate;
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		mix-blend-mode: multiply;
	}
</style>

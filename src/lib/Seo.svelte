<script lang="ts">
	// Title, description, canonical address and link preview for one page.
	// A page can bring its own 1200 by 630 picture; the rest share the stool.
	let {
		title,
		description,
		path,
		preview = '/link-preview.png',
		previewAlt = 'FRIFORM. Engineered art. Artful engineering.'
	}: {
		title: string;
		description: string;
		path: string;
		preview?: string;
		previewAlt?: string;
	} = $props();

	const site = 'https://friform.nyc';
	const image = $derived(site + preview);
	const url = $derived(site + path);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Friform" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={previewAlt} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

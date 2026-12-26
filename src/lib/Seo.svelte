<script lang="ts">
	// Title, description, canonical address and link preview for one page.
	let { title, description, path }: { title: string; description: string; path: string } = $props();

	const site = 'https://friform.nyc';
	const image = `${site}/link-preview.png`;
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
	<meta property="og:image:alt" content="FRIFORM. Deeply technical AI. Genuinely good design." />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

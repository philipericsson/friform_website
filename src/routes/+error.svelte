<script lang="ts">
	import { page } from '$app/state';

	const missing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{missing ? 'Page not found' : 'Something went wrong'} | FRIFORM</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="container mx-auto flex min-h-[calc(100svh_-_10rem)] items-center px-4">
	<div>
		<h1 class="display mb-8">
			{#if missing}
				NO SUCH<br />
				PAGE. <span class="text-lg font-normal italic opacity-70 md:text-2xl lg:text-3xl">[404]</span>
			{:else}
				SOMETHING<br />
				BROKE. <span class="text-lg font-normal italic opacity-70 md:text-2xl lg:text-3xl">[{page.status}]</span>
			{/if}
		</h1>
		<a href="/" class="button button-primary">Back to home</a>
	</div>
</div>

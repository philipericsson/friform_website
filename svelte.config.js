import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
	preprocess: vitePreprocess(),
	kit: { 
		adapter: adapter({
			// Named 404.html (not index.html) so the SPA fallback doesn't overwrite
			// the prerendered homepage, and so GitHub Pages serves it automatically
			// for unknown addresses. Real pages must be prerendered: anything that falls
			// through to this file is sent with a 404 status, which search engines skip.
			fallback: '404.html'
		})
	}
};

export default config;

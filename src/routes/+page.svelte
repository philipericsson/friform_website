<script lang="ts">
  import { onMount } from 'svelte';
  import Seo from '#lib/Seo.svelte';

  // Tells search engines what Friform is and who is behind it
  const about = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Friform',
    legalName: 'Friform LLC',
    url: 'https://friform.nyc/',
    logo: 'https://friform.nyc/icon-512.png',
    description: 'A New York studio where engineering meets art.',
    founder: {
      '@type': 'Person',
      name: 'Philip Ericsson',
      url: 'https://friform.nyc/',
      sameAs: ['https://www.linkedin.com/in/philipericsson/', 'https://github.com/philipericsson']
    }
  });

  onMount(() => {
    const script = document.createElement('script');
    script.src = '/scripts/fluid-simulation.js';
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
      (window as any).__friformFluidActive = false;
    };
  });
</script>

<Seo
  title="FRIFORM | Where engineering meets art"
  description="Friform is a New York studio where engineering meets art, founded by Philip Ericsson. Engineered art, artful engineering."
  path="/"
/>

<svelte:head>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- a fixed text, nothing from visitors -->
  {@html `<script type="application/ld+json">${about}</${'script'}>`}
</svelte:head>

<div data-clear-header class="hero-fluid bg-light min-h-[100svh] md:min-h-[calc(100svh_-_10rem)] flex items-center">
  <canvas id="fluid-canvas" class="fluid-canvas"></canvas>
  <div class="container mx-auto px-4 pt-0">
    <div class="max-w-4xl">
      <h1 class="display mb-8">
        FREE.<br />
        FORM. <span class="text-lg md:text-2xl lg:text-3xl font-normal italic opacity-90">[EN]</span><br />
        FRIFORM. <span class="text-lg md:text-2xl lg:text-3xl font-normal italic opacity-90">[SV]</span>
      </h1>
      <a
        href="/contact#say-hello"
        class="button button-primary"
      >
        Get in touch
      </a>
    </div>
  </div>
</div>

<section class="py-24 bg-gray">
  <div class="container mx-auto px-4">
    <div>
      <h2 class="heading mb-16">
        Engineered art.<br />
        Artful engineering.
      </h2>

      <!-- Project showcases -->
      <div class="grid md:grid-cols-2 gap-x-8 gap-y-16">
        <!-- The link's ::after stretches over the card, so the whole card is clickable
             while only its own text is read out as the link -->
        <div class="group relative">
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/voices-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/voices.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/voices.webp" alt="Blue spirals and petals opening into a flower beside a large yellow spiral" class="w-full h-full object-cover">
          </picture>
          <h3 class="text-xl font-bold mb-2">Painting after Hilma af Klint</h3>
          <p>The Eleventh Largest finetuned FLUX.2 klein, an open-source image model, on 30 pictures, half of them hers, and shows how it learned.</p>
          <p class="mt-3">
            <a href="/work/the-eleventh-largest" class="font-bold after:absolute after:inset-0">
              <span class="underline underline-offset-4 decoration-1 group-hover:decoration-2 group-focus-within:decoration-2">See The Eleventh Largest</span>
              <span aria-hidden="true" class="inline-block transition-transform duration-150 group-hover:translate-x-1 group-focus-within:translate-x-1 motion-reduce:transition-none">→</span>
            </a>
          </p>
        </div>
        <div class="group relative">
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/spittin-bars-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/spittin-bars.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/spittin-bars.webp" alt="New York’s 52nd Street at night in 1948, seen through the bars of a sound meter on pink" class="w-full h-full object-cover">
          </picture>
          <h3 class="text-xl font-bold mb-2">Writing lyrics one word at a time</h3>
          <p>Spittin’ Bars finetuned Pythia, an open-source language model, and lets you play with how it works.</p>
          <p class="mt-3">
            <a href="/work/spittin-bars" class="font-bold after:absolute after:inset-0">
              <span class="underline underline-offset-4 decoration-1 group-hover:decoration-2 group-focus-within:decoration-2">See Spittin’ Bars</span>
              <span aria-hidden="true" class="inline-block transition-transform duration-150 group-hover:translate-x-1 group-focus-within:translate-x-1 motion-reduce:transition-none">→</span>
            </a>
          </p>
        </div>
      </div>
      
      <div class="mt-16">
        <a 
          href="/work/" 
          class="button button-secondary"
        >
          View more
        </a>
      </div>
    </div>
  </div>
</section>

<style>
  .hero-fluid {
    position: relative;
    z-index: 0;
    overflow: hidden;
    margin-top: calc(-1 * var(--header-h));
    padding-top: var(--header-h);
  }

  .fluid-canvas {
    position: absolute;
    inset: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    display: block;
  }

  .hero-fluid :global(.container) {
    position: relative;
    z-index: 1;
    pointer-events: none;
  }

  .hero-fluid :global(.container a) {
    pointer-events: auto;
  }
</style>
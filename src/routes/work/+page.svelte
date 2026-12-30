<script lang="ts">
  import Seo from '#lib/Seo.svelte';
</script>

<Seo
  title="Our Work | FRIFORM"
  description="Selected work from Friform, a New York studio where engineering meets art."
  path="/work/"
/>

<div class="bg-light min-h-[60svh] pt-12 pb-24">
  <div class="container mx-auto px-4">
    <div>
      <h1 class="display">SELECTED<br />PROJECTS.</h1>

      <div class="grid md:grid-cols-2 gap-x-8 gap-y-16 mt-16">
        <!-- The link's ::after stretches over the card, so the whole card is clickable
             while only its own text is read out as the link -->
        <div class="group relative">
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/voices-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/voices.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/voices.webp" alt="Blue spirals and petals opening into a flower beside a large yellow spiral" class="w-full h-full object-cover">
          </picture>
          <h3 class="text-xl font-bold mb-2">Painting after Hilma af Klint</h3>
          <p>The Eleventh Largest finetuned FLUX.2 klein, an open-source image model, on 30 pictures, and shows how it learned.</p>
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
            <img src="/images/optimized/desktop/spittin-bars.webp" alt="New York’s 52nd Street at night in 1948, seen through the bars of a sound meter on yellow" class="w-full h-full object-cover">
          </picture>
          <h3 class="text-xl font-bold mb-2">Is creativity only human?</h3>
          <p>Spittin’ Bars finetuned Pythia, an open-source language model, on a dataset of song lyrics to find out.</p>
          <p class="mt-3">
            <a href="/work/spittin-bars" class="font-bold after:absolute after:inset-0">
              <span class="underline underline-offset-4 decoration-1 group-hover:decoration-2 group-focus-within:decoration-2">See Spittin’ Bars</span>
              <span aria-hidden="true" class="inline-block transition-transform duration-150 group-hover:translate-x-1 group-focus-within:translate-x-1 motion-reduce:transition-none">→</span>
            </a>
          </p>
        </div>
        <div class="group relative">
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/coins-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/coins.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/coins.webp" alt="Ceiling of colorful blown glass" class="w-full h-full object-cover">
          </picture>
          <h3 class="text-xl font-bold mb-2">Talking to your money</h3>
          <p>Built Krona, a money app run by custom AI agents, with secure bank connections through Plaid. Approved for the App Store.</p>
          <p class="mt-3">
            <a href="/work/krona" class="font-bold after:absolute after:inset-0">
              <span class="underline underline-offset-4 decoration-1 group-hover:decoration-2 group-focus-within:decoration-2">See Krona</span>
              <span aria-hidden="true" class="inline-block transition-transform duration-150 group-hover:translate-x-1 group-focus-within:translate-x-1 motion-reduce:transition-none">→</span>
            </a>
          </p>
        </div>
        <div>
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/eelexflying-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/eelexflying.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/eelexflying.webp" alt="Electric boat at speed off a rocky coast" class="w-full h-full object-cover">
          </picture>
          <h3 class="text-xl font-bold mb-2">Range for electric boats</h3>
          <p>ML-driven range calculation system built during a prior engineering role in the electric marine industry, integrating the Google Maps API for route and battery-aware range estimation.</p>
        </div>
        <div>
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/hands-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/hands.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/hands.webp" alt="Hand holding a cactus on a stick against a pink wall" class="w-full h-full object-cover object-[center_80%]">
          </picture>
          <h3 class="text-xl font-bold mb-2">Reading hand gestures</h3>
          <p>Hand-gesture frame extraction and dataset segmentation used to train a computer vision model for gesture recognition.</p>
        </div>
        <div>
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/homes-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/homes.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/homes.webp" alt="Row of brightly painted houses" class="w-full h-full object-cover object-[center_25%]">
          </picture>
          <h3 class="text-xl font-bold mb-2">House hunting, automated</h3>
          <p>Property recommendation engine aggregating Sweden's largest real estate sites through automated agent workflows.</p>
        </div>
        <div>
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/xs1sea-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/xs1sea.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/xs1sea.webp" alt="Two people on an electric boat at sunset" class="w-full h-full object-cover">
          </picture>
          <h3 class="text-xl font-bold mb-2">Monitoring an electric fleet</h3>
          <p>In-house infotainment and monitoring system built during a prior engineering role, replacing a third-party vendor platform.</p>
        </div>
      </div>
    </div>
  </div>
</div>

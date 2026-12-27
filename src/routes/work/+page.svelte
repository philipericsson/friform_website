<script lang="ts">
  import Seo from '#lib/Seo.svelte';
</script>

<Seo
  title="Our Work | FRIFORM"
  description="Portfolio of work from Friform, a technology studio based in NYC"
  path="/work/"
/>

<div class="bg-light min-h-[60svh] pt-12 pb-24">
  <div class="container mx-auto px-4">
    <div>
      <h1 class="display">SELECTED<br />PROJECTS.</h1>

      <div class="grid md:grid-cols-2 gap-x-8 gap-y-16 mt-16">
        <!-- The link's ::after stretches over the card, so the whole card is clickable
             while only "See Krona" is read out as the link -->
        <div class="group relative">
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/coins-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/coins.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/coins.webp" alt="Ceiling of colorful blown glass" class="w-full h-full object-cover">
          </picture>
          <h3 class="text-xl font-bold mb-2">Custom Agentic AI</h3>
          <p>Built Krona, a money app run by custom AI agents, with secure bank connections through Plaid. Approved for the App Store.</p>
          <p class="mt-3">
            <a href="/work/krona" class="font-bold after:absolute after:inset-0">
              <span class="underline underline-offset-4 decoration-1 group-hover:decoration-2 group-focus-within:decoration-2">See Krona</span>
              <span aria-hidden="true" class="inline-block transition-transform duration-150 group-hover:translate-x-1 group-focus-within:translate-x-1 motion-reduce:transition-none">→</span>
            </a>
          </p>
        </div>
        <div class="group relative">
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/cocktail-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/cocktail.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/cocktail.webp" alt="Orange slice in a glass of pink drink against a blue background" class="w-full h-full object-cover">
          </picture>
          <h3 class="text-xl font-bold mb-2">LLM Finetuning</h3>
          <p>Is rhythm, creativity and a sense of deeper meaning uniquely human? Finetuned Pythia, an open-source language model, on 29 songs to find out. A research project at Cornell University.</p>
          <p class="mt-3">
            <a href="/work/llm-finetuning" class="font-bold after:absolute after:inset-0">
              <span class="underline underline-offset-4 decoration-1 group-hover:decoration-2 group-focus-within:decoration-2">See the project</span>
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
          <h3 class="text-xl font-bold mb-2">Electric Boat Range Algorithm</h3>
          <p>ML-driven range calculation system built during a prior engineering role in the electric marine industry, integrating the Google Maps API for route and battery-aware range estimation.</p>
        </div>
        <div>
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/hands-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/hands.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/hands.webp" alt="Hand holding a cactus on a stick against a pink wall" class="w-full h-full object-cover object-[center_80%]">
          </picture>
          <h3 class="text-xl font-bold mb-2">Computer Vision Model Development</h3>
          <p>Hand-gesture frame extraction and dataset segmentation used to train a computer vision model for gesture recognition.</p>
        </div>
        <div>
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/homes-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/homes.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/homes.webp" alt="Row of brightly painted houses" class="w-full h-full object-cover object-[center_25%]">
          </picture>
          <h3 class="text-xl font-bold mb-2">AI Agents for Real Estate</h3>
          <p>Property recommendation engine aggregating Sweden's largest real estate sites through automated agent workflows.</p>
        </div>
        <div>
          <picture class="block aspect-video mb-4">
            <source srcset="/images/optimized/mobile/xs1sea-mobile.webp" media="(max-width: 767px)" type="image/webp">
            <source srcset="/images/optimized/desktop/xs1sea.webp" media="(min-width: 768px)" type="image/webp">
            <img src="/images/optimized/desktop/xs1sea.webp" alt="Two people on an electric boat at sunset" class="w-full h-full object-cover">
          </picture>
          <h3 class="text-xl font-bold mb-2">EV Fleet Management App</h3>
          <p>In-house infotainment and monitoring system built during a prior engineering role, replacing a third-party vendor platform.</p>
        </div>
      </div>
    </div>
  </div>
</div>

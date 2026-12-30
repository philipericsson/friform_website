<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import '../app.css';

	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/work/', label: 'Work' },
		{ href: '/contact', label: 'Contact' }
	];

	let { children } = $props();
	let triggerEl: HTMLButtonElement | undefined = $state();
	let headerEl: HTMLElement | undefined = $state();
	let menuEl: HTMLElement | undefined = $state();
	let mobileMenuOpen = $state(false);
	let headerHidden = $state(false);
	let headerSolid = $state(false);
	let logoCollapsed = $state(false);

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
		// The trigger is only reachable when the header is showing, but opening the
		// menu should pin it there regardless of where the scroll handler left it.
		if (mobileMenuOpen) headerHidden = false;
	}

	afterNavigate(({ shallow }) => {
		// SvelteKit 3 also calls this for shallow routing, which is not a page change
		if (shallow) return;
		mobileMenuOpen = false;
		updateHeaderGround();
	});

	// The header is clear at the top of a page and over the homepage color art. Past
	// that it needs a white ground, or the links vanish into the photos behind them.
	function updateHeaderGround() {
		const hero = document.querySelector('[data-clear-header]');
		const clearUntil = hero ? hero.getBoundingClientRect().bottom : -window.scrollY;
		headerSolid = clearUntil < (headerEl?.offsetHeight ?? 0) && window.scrollY > 0;
	}

	// Match on a normalised path: a trailing slash or a direct .html hit would
	// otherwise silently drop the current-page marker.
	function isCurrent(href: string) {
		const normalise = (p: string) => p.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
		return normalise(page.url.pathname) === normalise(href);
	}

	// Lock the page behind the overlay. Parking the body at a negative offset is the
	// only variant iOS Safari honours; anything else lets the page scroll underneath
	// and drops you at the top on close.
	let savedScrollY = 0;

	$effect(() => {
		const body = document.body;
		if (mobileMenuOpen) {
			savedScrollY = window.scrollY;
			body.style.position = 'fixed';
			body.style.top = `-${savedScrollY}px`;
			body.style.left = '0';
			body.style.right = '0';
			return () => {
				body.style.position = '';
				body.style.top = '';
				body.style.left = '';
				body.style.right = '';
				window.scrollTo(0, savedScrollY);
			};
		}
	});

	function closeMenu() {
		mobileMenuOpen = false;
		triggerEl?.focus();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!mobileMenuOpen) return;

		if (event.key === 'Escape') {
			closeMenu();
			return;
		}

		if (event.key !== 'Tab') return;

		// The header stays visible above the overlay, so its trigger and logo are part
		// of the menu's surface and belong in the cycle. Zero-width entries are the
		// desktop nav links, which are display:none at this breakpoint.
		const focusable = [
			...(headerEl?.querySelectorAll<HTMLElement>('a, button') ?? []),
			...(menuEl?.querySelectorAll<HTMLElement>('a') ?? [])
		].filter((el) => el.getBoundingClientRect().width > 0);
		if (focusable.length === 0) return;

		const first = focusable[0];
		const last = focusable[focusable.length - 1];
		const active = document.activeElement;

		if (event.shiftKey && (active === first || !focusable.includes(active as HTMLElement))) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && active === last) {
			event.preventDefault();
			first.focus();
		}
	}

	onMount(() => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let collapseTimer: ReturnType<typeof setTimeout> | undefined;

		if (prefersReducedMotion) {
			logoCollapsed = true;
		} else {
			collapseTimer = setTimeout(() => {
				logoCollapsed = true;
			}, 1400);
		}

		const SHOW_NEAR_TOP = 80; // always show while this close to the top
		const HIDE_THRESHOLD = 10; // ignore tiny scroll jitter

		let lastScrollY = window.scrollY;
		let ticking = false;

		function handleScroll() {
			const currentScrollY = window.scrollY;
			updateHeaderGround();

			if (mobileMenuOpen) {
				lastScrollY = currentScrollY;
				ticking = false;
				return;
			}

			if (currentScrollY < SHOW_NEAR_TOP) {
				headerHidden = false;
			} else if (currentScrollY > lastScrollY + HIDE_THRESHOLD) {
				headerHidden = true;
			} else if (currentScrollY < lastScrollY - HIDE_THRESHOLD) {
				headerHidden = false;
			}

			lastScrollY = currentScrollY;
			ticking = false;
		}

		function onScroll() {
			if (!ticking) {
				requestAnimationFrame(handleScroll);
				ticking = true;
			}
		}

		// The menu only exists below md. Crossing that breakpoint while it is open --
		// rotating a large phone to landscape -- would hide it and its close button by
		// CSS while the body stayed scroll-locked, leaving no way back.
		const desktopQuery = window.matchMedia('(min-width: 768px)');
		function closeOnDesktop(event: MediaQueryListEvent) {
			if (event.matches) mobileMenuOpen = false;
		}
		desktopQuery.addEventListener('change', closeOnDesktop);

		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			window.removeEventListener('scroll', onScroll);
			desktopQuery.removeEventListener('change', closeOnDesktop);
			clearTimeout(collapseTimer);
		};
	});
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="min-h-screen bg-light text-dark">
  <header bind:this={headerEl} class="fixed top-0 left-0 w-full z-50 header-slide" class:header-hidden={headerHidden} class:header-solid={headerSolid}>
    <div class="container mx-auto py-2 px-4">
      <nav class="flex items-center justify-between">
        <!-- Desktop navigation: one group on the left, the logo alone on the right -->
        <div class="hidden md:flex space-x-8">
          {#each navLinks as link (link.href)}
            <a
              href={link.href}
              class="nav-link text-2xl font-medium tracking-[-0.02em]"
              class:nav-link-current={isCurrent(link.href)}
              aria-current={isCurrent(link.href) ? 'page' : undefined}
            >
              {link.label}
            </a>
          {/each}
        </div>

        <!-- Mobile menu button -->
        <button
          bind:this={triggerEl}
          class="menu-trigger md:hidden text-dark flex items-center justify-center"
          onclick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6">
            {#if mobileMenuOpen}
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            {:else}
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            {/if}
          </svg>
        </button>

        <!-- Logo sits at the right edge at every breakpoint -->
        <div class="flex justify-end">
          <a href="/" class="flex items-center cursor-pointer" aria-label="Friform home">
            <!-- Line version of the stool: the engraving's fine lines blur below 96px -->
            <img src="/brand/stool-line.svg" alt="" width="41" height="48" class="h-12 w-auto shrink-0" />
            <span class="logo-wordmark text-2xl font-bold tracking-tight" class:logo-wordmark-collapsed={logoCollapsed && !mobileMenuOpen}>FRIFORM</span>
          </a>
        </div>
      </nav>
    </div>
  </header>

  <!-- Mobile menu: a full-viewport page under the header, not an overlay on top of it -->
  <div
    bind:this={menuEl}
    id="mobile-menu"
    class="mobile-menu bg-light md:hidden"
    class:mobile-menu-open={mobileMenuOpen}
  >
    <div class="container mx-auto px-4">
      <ul class="menu-list">
        {#each navLinks as link, i (link.href)}
          <li style="--i: {i}">
            <a
              href={link.href}
              class="menu-link text-dark"
              class:menu-link-active={isCurrent(link.href)}
              aria-current={isCurrent(link.href) ? 'page' : undefined}
            >
              {link.label}
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </div>
  
  <!-- Spacer to prevent content from being hidden behind fixed header -->
  <div class="header-spacer"></div>
  
  <main>
	{@render children()}
  </main>
  
  <footer class="bg-light text-dark border-t border-dark/15">
	<div class="container mx-auto px-4 py-6 md:py-7">
	  <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 text-sm">
		<p><span class="font-bold">FRIFORM</span> <span class="text-dark/70">— A New York studio where engineering meets art, founded by Philip Ericsson</span></p>
		<p class="text-dark/70">&copy; {new Date().getFullYear()} Friform. All rights reserved.</p>
	  </div>
	</div>
  </footer>
</div>

<style>
  .menu-trigger {
    /* rem, so the target grows with the reader's font-size setting */
    min-width: 2.75rem;
    min-height: 2.75rem;
    margin-left: -0.5rem;
  }

  .nav-link {
    text-decoration: none;
  }

  .nav-link:hover,
  .nav-link-current {
    text-decoration: underline;
    /* The menu's 0.045em lands on 1px here, the thinnest a browser can draw, so
       the rule reads as a hairline rather than a mark. 0.0833em puts the nav on
       the same rendered 2px as the menu, and renders identically on 1x and 2x
       displays where 1.5px would round unpredictably. */
    text-decoration-thickness: 0.0833em;
    text-underline-offset: 0.15em;
  }

  .mobile-menu {
    position: fixed;
    inset: 0;
    min-height: 100svh;
    z-index: 40;
    padding-top: var(--header-h);
    overflow-y: auto;
    visibility: hidden;
    opacity: 0;
    /* Opens instantly so the ground is opaque before the items move; fades on close. */
    transition: opacity 0.2s ease, visibility 0s linear 0.2s;
  }

  .mobile-menu-open {
    visibility: visible;
    opacity: 1;
    transition: none;
  }

  .menu-list {
    font-size: clamp(2.25rem, 12vw, 3.5rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.35;
    /* em, so the offset tracks the fluid type rather than a fixed gap */
    margin-top: 0.3em;
  }

  .menu-list li {
    opacity: 0;
    transform: translateY(0.2em);
  }

  .mobile-menu-open .menu-list li {
    animation: menuItemIn 0.4s ease forwards;
    animation-delay: calc(var(--i) * 60ms);
  }

  @keyframes menuItemIn {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .menu-link {
    display: inline-block;
    text-decoration: none;
  }

  .menu-link-active {
    text-decoration: underline;
    /* em keeps the rule hairline-thin relative to whatever size the type resolves to */
    text-decoration-thickness: 0.045em;
    text-underline-offset: 0.1em;
  }

  @media (prefers-reduced-motion: reduce) {
    .mobile-menu {
      transition: none;
    }

    .menu-list li,
    .mobile-menu-open .menu-list li {
      animation: none;
      opacity: 1;
      transform: none;
    }
  }

  .header-spacer {
    height: var(--header-h);
  }

  .header-slide {
    transform: translateY(0);
    transition: transform 0.3s ease, background-color 0.2s ease;
  }

  .header-solid {
    background-color: #ffffff;
    box-shadow: 0 0.0625rem 0 rgba(34, 34, 34, 0.15);
  }

  .header-hidden {
    transform: translateY(-100%);
  }

  .logo-wordmark {
    display: inline-block;
    overflow: hidden;
    white-space: nowrap;
    max-width: 12rem;
    margin-left: 0.6rem;
    opacity: 1;
    transition: max-width 0.5s ease, margin-left 0.5s ease, opacity 0.4s ease;
  }

  .logo-wordmark-collapsed {
    max-width: 0;
    margin-left: 0;
    opacity: 0;
  }

  /* No menu to open on desktop, so the wordmark would never come back once it
     collapsed. Above md it simply stays out, holding the right corner. */
  @media (min-width: 768px) {
    .logo-wordmark-collapsed {
      max-width: 12rem;
      margin-left: 0.6rem;
      opacity: 1;
    }
  }
</style>
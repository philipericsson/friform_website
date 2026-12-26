# Friform Website

The official website for Friform, a tech studio based in New York. Three pages — home, work, and contact — showcasing the studio's philosophy and selected projects.

## Technology Stack

- **Framework**: SvelteKit 3 (Svelte 5, Vite 8) with `adapter-static`, built as a fully static site. Needs Node 22.17 or newer, and the config lives in `vite.config.ts`
- **Styling**: Tailwind CSS v3
- **Language**: TypeScript
- **Contact form**: EmailJS + reCAPTCHA v2 (see `CONTACT_FORM_SETUP.md`)
- **Deployment**: GitHub Actions → GitHub Pages, served from a custom domain via `static/CNAME`

## Design Philosophy

A minimalist, monochrome design system: black and white, with Inter for all type. Color comes from the photos and the homepage fluid effect, never from the interface. Corners are square, and text and pictures share one left edge.

- Palette is `dark` (#222222), `light` (#FFFFFF), and `gray` (#F0F0F0) — see `tailwind.config.js`
- Inter, self-hosted, as the sole typeface
- The logo is Alvar Aalto's Stool 60 with the FRIFORM wordmark, anchored to the header's right edge at every breakpoint, with a collapsing text lockup on scroll
- A full-page mobile menu (not a dropdown), with focus trapping and scroll locking
- Header hides on scroll-down and reveals on scroll-up
- Home hero runs an interactive WebGL fluid simulation (`static/scripts/fluid-simulation.js`)
- Deliberate attention to accessibility: text contrast is checked against WCAG's 4.5:1 minimum wherever opacity is used for hierarchy

The logo files, colors and rules are in [brand/](brand/README.md).

## Development

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

The contact form needs EmailJS/reCAPTCHA environment variables to send mail locally — see `CONTACT_FORM_SETUP.md`. Without them the form still renders but submissions will fail.

### Other scripts

- `npm run check` — type-check with svelte-check
- `npm run lint` — Prettier + ESLint
- `npm run format` — Prettier write

## Structure

- `/src/routes/` — pages: `/` (home), `/work`, `/contact` (the contact form is handled client-side with EmailJS)
- `/src/lib/Seo.svelte` — per-page title, description, canonical URL and link preview
- `/src/app.css` — global styles
- `/static/images/` — photos, including `optimized/mobile` and `optimized/desktop` variants served via `<picture>`
- `/static/brand/` — the two stool drawings the site uses
- `/static/scripts/fluid-simulation.js` — the homepage hero's WebGL fluid shader
- `/static/fonts/` — self-hosted Inter
- `/brand/` — logo files, icons and brand rules (not published with the site)
- `/.github/workflows/` — GitHub Pages deploy workflow

## Deployment

Pushes to `main` trigger a GitHub Actions workflow that builds the site (with the EmailJS/reCAPTCHA keys injected from repo secrets) and deploys the static output to GitHub Pages, served from the domain in `static/CNAME`.

## Version Strategy

### Version Format
MAJOR.MINOR.PATCH (X.Y.Z)

### Number Definitions

#### MAJOR Version (X)
- Increment when making incompatible API changes
- Represents breaking changes
- Examples: complete redesigns, removing features, changing how core functionality works

#### MINOR Version (Y)
- Increment when adding functionality in a backward-compatible manner
- Represents new features that don't break existing functionality
- Examples: adding new sections, features, or capabilities

#### PATCH Version (Z)
- Increment when making backward-compatible bug fixes
- Represents maintenance updates and small improvements
- Examples: fixing typos, adjusting colors, fixing broken links

### Additional Rules
- Pre-release versions can be denoted with a hyphen (e.g., 1.0.0-alpha, 1.0.0-beta.2)
- Build metadata can be added with a plus sign (e.g., 1.0.0+20240404)
- Version numbers should never contain leading zeros
- Versions are compared numerically (e.g., 1.10.0 > 1.9.0)

### Examples
- 2.0.0: Major update with breaking changes
- 1.1.0: Added new features (backward-compatible)
- 1.0.1: Bug fixes and minor improvements
- 1.0.0-alpha: Pre-release alpha version
- 1.0.0-beta.2: Second beta pre-release

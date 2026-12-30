# Friform brand

The mark is Alvar Aalto's Stool 60, paired with FRIFORM in Inter Bold.

## Logo

Pick the stool by its height:

| Version   | Size                 | Use                                      |
| --------- | -------------------- | ---------------------------------------- |
| Engraving | 96 px / 25 mm and up | Covers, posters, slides, print           |
| Line      | 28-95 px / 8-25 mm   | Site header, app icons, documents, email |
| Solid     | Under 28 px / 8 mm   | Favicons, footers                        |

- `on-light` files are for white and mist. `on-dark` files are for ink and darkened photos.
- The ink line logo can also sit on a flat project color, like the pink of Spittin' Bars.
- Clear space is the height of the letters, on every side.
- The smallest full logo has a stool 24 px or 7 mm high. Below that, use the solid stool alone.
- Don't recolor, tilt, invert or letterspace the logo, or put it on a busy photo.
- The letters are outlines, so the SVGs need no font.

## Color

| Name     | Hex       | Use                                        |
| -------- | --------- | ------------------------------------------ |
| White    | `#FFFFFF` | Main background, and the wood of the stool |
| Mist     | `#F0F0F0` | Alternate sections and callouts            |
| Ink      | `#222222` | Logo, headlines, body text, buttons        |
| Graphite | `#646464` | Captions, bracket notes, field borders     |
| Hairline | `#DEDEDE` | Thin dividers only, never text             |

Graphite is 5.9:1 on white and 5.2:1 on mist, so it passes WCAG AA for text of any size.

### Paint

The homepage animation, and still pictures of it on our own posts. The five inks mix like ink on paper.

| Name   | Hex       |
| ------ | --------- |
| Flame  | `#EE4A22` |
| Orange | `#FB9412` |
| Sky    | `#5BB9E6` |
| Pink   | `#F9AEA8` |
| Cobalt | `#6385F0` |

Never use them for text, buttons or backgrounds, and keep the logo off the paint.

## Type

Inter for everything.

- **Display:** Bold, capitals, -2% tracking, line height 1.06, ends with a period.
- **Heading:** Bold, sentence case, -2%.
- **Bracket note:** Regular italic, graphite, about 40% of the headline size, like _[EN]_.
- **Body:** Regular 17 px, line height 1.6.
- **Label:** Medium 12 px, capitals, +12%.

## Words

- **Tagline:** Engineered art. Artful engineering.
- **One line:** A New York studio where engineering meets art, founded by Philip Ericsson.
- **Project titles:** say what it does, not how it is built, like _Writing lyrics one word at a time_. The
  project's own name goes in the line below.
- **Descriptions:** one sentence anyone can follow. If a model made the picture, say so.

## Project pages

Every project is its own world.

- **Free to change:** colors, layout, pictures and how you play with it.
- **Always the same:** Inter, the menu and logo, plain writing, square corners on our own parts, and the
  closing row.
- A project with its own logo, like Krona, always uses that logo rather than its name in our type.

## Posts and link previews

- The work fills the top, then a plain title, then the line logo at the bottom left.
- Each project page has its own link preview, 1200 by 630, in `static/link-previews/`. Set it with
  `preview` and `previewAlt` on `Seo`. Pages without one use `static/link-preview.png`.

## Files

- `logo/` - every version as SVG
- `icons/` - favicons, app icons and profile pictures

The site serves its own copies from `static/`. If you change a file here, copy it there too.

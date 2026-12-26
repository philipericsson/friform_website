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

### Hero inks

The homepage animation is the one place outside the pictures with color. Its five inks come from the
two project pictures below it, and they mix like ink on paper.

| Name   | Hex       |
| ------ | --------- |
| Flame  | `#EE4A22` |
| Orange | `#FB9412` |
| Sky    | `#5BB9E6` |
| Pink   | `#F9AEA8` |
| Cobalt | `#6385F0` |

Use them only in the hero, never for text, buttons or backgrounds.

## Type

Inter for everything.

- **Display:** Bold, capitals, -2% tracking, line height 1.06, ends with a period.
- **Heading:** Bold, sentence case, -2%.
- **Bracket note:** Regular italic, graphite, about 40% of the headline size, like _[EN]_.
- **Body:** Regular 17 px, line height 1.6.
- **Label:** Medium 12 px, capitals, +12%.

## Files

- `logo/` - every version as SVG
- `icons/` - favicons, app icons and profile pictures

The site serves its own copies from `static/`. If you change a file here, copy it there too.

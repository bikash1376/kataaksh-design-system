---
title: "Template library"
slug: template-library
group: Overlays
origin: measured
summary: "A large window for finding, previewing and using a template."
related: [gallery-picker, facet-list, card]
---

# Template library

A large window for finding, previewing and using a template.

## Styles
- Up to 1200px wide and 85% of the screen high, radius 20. A 216px side panel on `--k-bg-soft`, results on the right.
- Side: where templates come from, each with a count, then a **Facet list**.
- Top: search across the full width, with Clear beside it once something is set.
- Cards: a whole drawing on a 14% tint of its colour, a hairline, then an 18px icon for the type and the name. Featured ones carry a star.
- Pressing a card opens its preview in the same window: picture, what you get, one button.

## Usage
### Use
- Templates, agents, anything with more than a dozen choices from several sources.
### Not for
- Six or fewer things: use **Gallery picker**.
- A public page of templates: use **Card**, template.

## Rules
- **Must** Show what is inside before people use it.
- **Must** Keep the search, filters and place in the list when they come back from a preview.
- **Must** Draw each cover whole. Because a screenshot shrunk to a card can't be read.
- **Should** Start on Featured, with "See 14 more".
- **Never** Put a template in someone's space without saying which space.

## Accessibility
- A dialog named "Templates". Results are counted aloud. Back returns focus to the card.

## Edge cases
| Scenario | Fix |
|---|---|
| A source is empty | Keep it in the list with a 0, and say how to add one |
| Narrow screen | Full screen. Filters fold behind a button that shows how many are on |

## API
| Prop | Type | Default |
|---|---|---|
| `sources` | `Source[]` | `required` |
| `templates` | `Template[]` | `required` |
| `onUse` | `(id, space) => Promise` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-bg-select` | #eaeaea | #2c2c2c |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-high` | #ffba18 | same |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |

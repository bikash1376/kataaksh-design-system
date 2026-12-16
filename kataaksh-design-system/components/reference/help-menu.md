---
title: "Help menu"
slug: help-menu
group: Navigation
origin: derived
summary: "Guides, news and a way to reach a person."
related: [dropdown-menu, tour, feedback-panel]
---

# Help menu

Guides, news and a way to reach a person.

## Styles
- A round 36px button with a question mark. A 10px dot in the count colour when something is new.
- Learning first, then a line, then the ways to reach you. New items have their own dot.

## Usage
### Use
- The app rail's end or the corner of the product.
### Not for
- The website: put help in the footer.

## Rules
- **Must** A dot goes when that item is opened, not when the menu is.
- **Never** Use dots for promotion. Because people stop looking.

## Accessibility
- The button says "Help, 2 new".

## Edge cases
| Scenario | Fix |
|---|---|
| Support is closed | Say when it opens, on the item |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `{ label, icon, isNew }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-count` | #cc2468 | same |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-bg-mute` | #f0f0f0 | #262626 |

---
title: "Mega menu"
slug: mega-menu
group: Navigation
origin: derived
summary: "A panel of products under one nav item."
related: [navbar]
---

# Mega menu

A panel of products under one nav item.

## Styles
- `--k-bg-raise`, radius 20, pop shadow.
- **Columns:** four columns under mono labels, 36px rows with a 20px app icon and the name only. For many products.
- **Name and line:** two columns, 20px app icon, 14px/600 name, 13px line. Up to eight.
- **Featured:** two or three links with a 44px soft tile.
- Panels share one container that resizes, 350ms.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **Columns** | Website | More than eight products | Names only, mono labels |
| **Name and line** | Website | Up to eight products or teams | Name with one line under it |
| **Featured** | Website | Two or three things to push | 44px soft tile |

## Usage
### Use
- More than five products.
### Not for
- Fewer: use a plain menu.

## Rules
- **Must** Open on click, and on hover after 100ms.
- **Should** Mark at most two items as New.
- **Never** Put a promo image in every panel.

## Accessibility
- The trigger has `aria-expanded`. Escape closes and returns focus.

## Edge cases
| Scenario | Fix |
|---|---|
| Pointer moves diagonally to the panel | Wait 150ms before closing |

## API
| Prop | Type | Default |
|---|---|---|
| `columns` | `Column[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-r-panel` | 20px | same |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-dur-slow` | 350ms | same |

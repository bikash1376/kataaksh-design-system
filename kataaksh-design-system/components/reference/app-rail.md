---
title: "App rail"
slug: app-rail
group: Work
origin: measured
summary: "The thin black bar that switches between products."
related: [sidebar]
---

# App rail

The thin black bar that switches between products.

## Styles
- Night, 48px wide, radius 12, inset 8px. Icons 20px.
- **With labels:** 72px wide, 11px name under each icon. The active one is 600.
- The active icon turns white and sits in its own glow, one hue per product. The glow slides between items.
- Hover: a faint white glow fades in over 200ms.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **With labels** | Product | The first weeks, and wide screens | 72px, name under the icon |
| **Icons only** | Product | People who know it, and narrow screens | 48px, names in tooltips |

## Usage
### Use
- Home, chat, AI and apps.
### Not for
- Pages inside a product: use **Sidebar**.

## Rules
- **Must** Five items at most, then Apps.
- **Must** Show a label under the icon or a tooltip.
- **Should** Let only the active item glow. Because the glow is the "you are here".

## Accessibility
- Use `<nav aria-label="Products">` and `aria-current="page"`.

## Edge cases
| Scenario | Fix |
|---|---|
| Under 768px | Becomes a bottom bar with four items |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `RailItem[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-night` | #000000 | same |
| `--k-night-ink-2` | #b4b4b4 | same |
| `--k-glow-rail` | 0 0 16px 4px | same |
| `--k-r-card` | 12px | same |

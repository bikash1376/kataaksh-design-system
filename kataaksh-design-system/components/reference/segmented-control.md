---
title: "Segmented control"
slug: segmented-control
group: Selection
origin: derived
summary: "Switches between two to four views of the same thing."
related: [tabs, view-tabs]
---

# Segmented control

Switches between two to four views of the same thing.

## Styles
- **sm**, for toolbars: 32px, radius 8, `--k-bg-mute` track, 3px padding, 13px text.
- **lg**, for pages: 44px pill, `--k-bg-soft` track, 4px padding, equal halves, 14px text.
- The active part is `--k-thumb` with the raise shadow.
- The white tile slides with a `layoutId` spring.

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **sm** | Product | Toolbars, settings, plans in settings | 32px, radius 8, grey track |
| **lg** | Website | Monthly or yearly on the pricing page | 44px pill, equal halves |

## Usage
### Use
- Day, week, month.
### Not for
- Going to a different page: use **Tabs**.

## Rules
- **Must** Keep labels to one word each: "Cheapest", not "Cheapest hours".
- **Must** Keep every label on one line. Short of room, first tighten the side padding from 12px to 6px, then become a **Select**.
- **Must** Try it at the narrowest width of its panel. Because panels can be dragged, so the width is never fixed.
- **Never** Use more than four segments.
- **Never** Shrink the text. Because 13px is already the smallest size people work in.

## Accessibility
- Use `role="radiogroup"`. Arrow keys move.

## Edge cases
| Scenario | Fix |
|---|---|
| Narrow container | Tighter padding, then a Select with the same name and value |
| Longer words in another language | The same two steps |

## API
| Prop | Type | Default |
|---|---|---|
| `options` | `string[]` | `required` |
| `size` | `sm \| lg` | `sm` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-thumb` | #ffffff | #3a3a3a |
| `--k-shadow-raise` | 0 1px 2px rgb(13 21 48 / .05), 0 0 0 1px rgb(0 0 0 / .06) | 0 1px 2px rgb(0 0 0 / .4), 0 0 0 1px rgb(255 255 255 / .08) |
| `--k-r-control` | 8px | same |

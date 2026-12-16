---
title: "Sheet"
slug: sheet
group: Overlays
origin: derived
summary: "Opens detail beside the list without losing your place."
related: [dialog, task-row]
---

# Sheet

Opens detail beside the list without losing your place.

## Styles
- Right side, 560px, full height, hairline on the left. Full width under 768px.

## Usage
### Use
- Task detail, filters on mobile, navigation on tablets.
### Not for
- A yes or no question: use **Dialog**.

## Rules
- **Must** Keep the list usable behind it on desktop.
- **Should** Put the open task in the URL.

## Accessibility
- Escape closes and focus returns to the row.

## Edge cases
| Scenario | Fix |
|---|---|
| Opening another row | Swap the content, do not slide again |

## API
| Prop | Type | Default |
|---|---|---|
| `side` | `right \| left \| bottom` | `right` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-ease-out` | cubic-bezier(.22, 1, .36, 1) | same |

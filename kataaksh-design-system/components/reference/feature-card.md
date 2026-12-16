---
title: "Feature card"
slug: feature-card
group: Marketing
origin: derived
summary: "One capability, shown by the real interface."
related: [app-grid, card]
---

# Feature card

One capability, shown by the real interface.

## Styles
- Radius 20, 1px `--k-line`, wash at the top, live crop, then title 18px/650 and one sentence.

## Usage
### Use
- Two to four main capabilities.
### Not for
- A list of small features: use **App grid**.

## Rules
- **Must** Show a working piece of UI, not an icon.
- **Must** Give each card in a set its own wash.
- **Never** Add a "Learn more" to every card. Link the title.

## Accessibility
- Mark the demo `aria-hidden` and describe it in the text.

## Edge cases
| Scenario | Fix |
|---|---|
| Demo wider than the card | Crop it on the right, never shrink the text |

## API
| Prop | Type | Default |
|---|---|---|
| `title` | `string` | `required` |
| `wash` | `warm \| cool \| pink \| indigo` | `cool` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-r-panel` | 20px | same |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-wash-cool` | radial-gradient(120% 90% at 50% 0%, #e6f3ff, transparent 70%) | radial-gradient(120% 90% at 50% 0%, rgb(0 145 255 / .18), transparent 70%) |

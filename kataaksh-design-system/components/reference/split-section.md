---
title: "Split section"
slug: split-section
group: Marketing
origin: measured
summary: "One point in words on one side, the proof on the other."
related: [feature-card, before-and-after]
---

# Split section

One point in words on one side, the proof on the other.

## Styles
- Two equal halves on a vertical hairline. Title 40px/650, one short paragraph, optional small button.
- The product crop fades out at the edge of the page. Sides swap on each row.

## Usage
### Use
- Explaining two or three capabilities in depth.
### Not for
- More than three in a row. Change the layout.

## Rules
- **Must** Line the text up with the middle of the visual.
- **Must** Use a different piece of product in each row.
- **Never** Repeat the same button in each row.

## Accessibility
- Text comes first in the source, whichever side it is on.

## Edge cases
| Scenario | Fix |
|---|---|
| Under 1024px | Stack, text above visual |

## API
| Prop | Type | Default |
|---|---|---|
| `title` | `string` | `required` |
| `flip` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-section` | clamp(80px, 10vw, 140px) | same |

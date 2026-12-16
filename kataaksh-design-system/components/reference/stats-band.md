---
title: "Stats band"
slug: stats-band
group: Marketing
origin: measured
summary: "Three results in large type."
related: [stat, testimonial]
---

# Stats band

Three results in large type.

## Styles
- Night, radius 20. Title 24–30px left, hairline, then three numbers at 56px/700 with one line each.
- Each number counts up once, in 1.1s, when the band comes into view.

## Usage
### Use
- When the numbers are real and have a source.
### Not for
- Before that. Leave the section out.

## Rules
- **Must** Give each number its source and date.
- **Never** Count up again when people scroll back.

## Accessibility
- Screen readers get the final number, never the counting. Reduced motion shows it at once.

## Edge cases
| Scenario | Fix |
|---|---|
| Only one good number | Put it in a sentence |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `{ value, unit, label }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-night` | #000000 | same |
| `--k-night-line` | #2a2a2a | same |
| `--k-night-ink-2` | #b4b4b4 | same |

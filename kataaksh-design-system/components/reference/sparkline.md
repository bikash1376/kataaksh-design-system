---
title: "Sparkline"
slug: sparkline
group: Data
origin: derived
summary: "The direction of a number, without axes."
related: [stat, chart]
---

# Sparkline

The direction of a number, without axes.

## Styles
- 96 by 28, 1.5px line in `--k-ink-faint`, indigo dot on the last point.

## Usage
### Use
- Beside a stat, in a table cell.
### Not for
- Reading exact values: use **Chart**.

## Rules
- **Must** Always put the current number next to it.
- **Never** Fill the area or add a gradient.

## Accessibility
- One image with a label that lists the values.

## Edge cases
| Scenario | Fix |
|---|---|
| Fewer than four points | Leave it out |

## API
| Prop | Type | Default |
|---|---|---|
| `data` | `number[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-faint` | #838383 | #7b7b7b |
| `--k-indigo` | #6647f0 | #b38cff |

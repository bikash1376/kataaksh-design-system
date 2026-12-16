---
title: "Comparison table"
slug: comparison-table
group: Marketing
origin: measured
summary: "Plans or options, compared line by line."
related: [pricing-card, table]
---

# Comparison table

Plans or options, compared line by line.

## Styles
- Row label left, values centred, hairlines between rows. Your column sits on `--k-bg-soft` from top to bottom.
- Yes is a tick, no is a dash. Group titles are 13px in `--k-ink-3`.

## Usage
### Use
- Below pricing, or on a comparison page.
### Not for
- Two plans that differ by three things: use **Before and after**.

## Rules
- **Must** Keep the header visible while scrolling.
- **Must** Date any claim about another product, and link the source.
- **Never** Mark the other side with red crosses.

## Accessibility
- Ticks and dashes carry hidden text: "Included", "Not included".

## Edge cases
| Scenario | Fix |
|---|---|
| Mobile | Pick two columns to compare at a time |

## API
| Prop | Type | Default |
|---|---|---|
| `columns` | `string[]` | `required` |
| `rows` | `Row[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-line-soft` | #f0f0f0 | #222222 |
| `--k-done-fill` | #30a46c | same |

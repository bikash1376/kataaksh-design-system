---
title: "Funnel table"
slug: funnel-table
group: Data
origin: derived
summary: "How many go on at each step, and where most are lost."
related: [table, chart, stat]
---

# Funnel table

How many go on at each step, and where most are lost.

## Styles
- A table: step, bar, count, share that went on. Bars 20px high, one colour, all starting at the left edge.
- The step that loses most has its share in 600 weight, and one sentence below names it.

## Usage
### Use
- Sign up, hiring, sales, bug fixing.
### Not for
- Steps people can skip or repeat: use a **Chart** or a count for each.

## Rules
- **Must** Compare with the step before, and say so in the header.
- **Never** Draw a tapering funnel. Because its area doesn't match the numbers.

## Accessibility
- A real table. The bars are hidden from screen readers, because the numbers say the same.

## Edge cases
| Scenario | Fix |
|---|---|
| Phone | Drop the bars, keep the numbers |
| A step has none | Show 0 and 0%, and leave the later steps empty |

## API
| Prop | Type | Default |
|---|---|---|
| `steps` | `{ name, count }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-indigo` | #6647f0 | #b38cff |
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-line-soft` | #f0f0f0 | #222222 |

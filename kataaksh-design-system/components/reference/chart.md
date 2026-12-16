---
title: "Chart"
slug: chart
group: Data
origin: derived
summary: "Answers one question about the work."
related: [stat]
---

# Chart

Answers one question about the work.

## Styles
- Title states the finding. One hue, others grey. Hairline grid, 13px labels, no frame.

## Usage
### Use
- Workload, throughput, burndown.
### Not for
- Two numbers: write a sentence.

## Rules
- **Must** Start bars at zero.
- **Must** Label values directly. Skip the legend.
- **Never** Use status colours for other categories.

## Accessibility
- Give a text summary and the data as a table.

## Edge cases
| Scenario | Fix |
|---|---|
| One category dwarfs the rest | Sort it, then label the values |

## API
| Prop | Type | Default |
|---|---|---|
| `data` | `Point[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-indigo` | #6647f0 | #b38cff |
| `--k-ink-disabled` | #b4b4b4 | #606060 |
| `--k-line-soft` | #f0f0f0 | #222222 |

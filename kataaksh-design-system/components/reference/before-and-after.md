---
title: "Before and after"
slug: before-and-after
group: Marketing
origin: measured
summary: "Two short lists that show the change."
related: [split-section, comparison-table]
---

# Before and after

Two short lists that show the change.

## Styles
- Two columns with one hairline between. Title 26px/650, four lines each. Left in `--k-ink-2`, right in ink.

## Usage
### Use
- Feature pages, once.
### Not for
- Attacking a competitor.

## Rules
- **Must** Pair the lines, so line two answers line two.
- **Should** Put the button under the right column.

## Accessibility
- Two lists with their own headings.

## Edge cases
| Scenario | Fix |
|---|---|
| Mobile | Stack, with the hairline between them |

## API
| Prop | Type | Default |
|---|---|---|
| `before, after` | `{ title, items }` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-done-fill` | #30a46c | same |

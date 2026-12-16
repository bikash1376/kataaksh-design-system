---
title: "Date range picker"
slug: date-range-picker
group: Inputs
origin: derived
summary: "Picks a start and an end."
related: [date-picker, popover, filter-bar]
---

# Date range picker

Picks a start and an end.

## Styles
- Outline button with the range in tabular figures. The panel has presets on top, a calendar, then the number of days.

## Usage
### Use
- Reports, sprints, filters.
### Not for
- A single due date: use **Date picker**.

## Rules
- **Must** Offer the ranges people ask for: this week, next week, this month.
- **Must** Show the length once both ends are set.

## Accessibility
- Days are buttons with full dates. The length is announced.

## Edge cases
| Scenario | Fix |
|---|---|
| Only a start is picked | "16 Dec – pick an end" |

## API
| Prop | Type | Default |
|---|---|---|
| `value` | `{ from, to }` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |

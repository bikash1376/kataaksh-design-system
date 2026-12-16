---
title: "Date picker"
slug: date-picker
group: Inputs
origin: derived
summary: "Picks a due date, with words as well as days."
related: [popover, input]
---

# Date picker

Picks a due date, with words as well as days.

## Styles
- Popover with quick choices (Today, Tomorrow, Next week) beside a month grid.
- Selected day: ink fill, white text. Today: indigo text.

## Usage
### Use
- Start and due dates.
### Not for
- Dates far in the past, such as a birthday: use an **Input**.

## Rules
- **Must** Show quick choices. Because most due dates are close.
- **Should** Accept typed words such as "fri" or "20 dec".
- **Never** Use red for weekends. Because red means overdue.

## Accessibility
- Arrow keys move by day, Page Up and Page Down by month.

## Edge cases
| Scenario | Fix |
|---|---|
| Due date before start date | Move the start date too, and say so |

## API
| Prop | Type | Default |
|---|---|---|
| `value` | `Date \| null` | `null` |
| `range` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-indigo` | #6647f0 | #b38cff |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |

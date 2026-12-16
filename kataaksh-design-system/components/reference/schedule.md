---
title: "Schedule"
slug: schedule
group: Data
origin: derived
summary: "Hours across, one row per thing: when it is free, when it runs, when it must end."
related: [timeline, change-bar, calendar-view]
---

# Schedule

Hours across, one row per thing: when it is free, when it runs, when it must end.

## Styles
- Hours stay on top of the rows, with a hairline down from each. Rows 48px, name and state on the left.
- A pale bar is the time allowed. Solid bars are when it runs, joined into one block per stretch, with the length written inside.
- The end is a small handle with its time always written beside it.
- A key above the rows names all three marks.

## Usage
### Use
- Night jobs, charging, shifts, room bookings.
### Not for
- Work across days or weeks: use **Timeline**.
- Only the result matters: use a list with **Change bar**.

## Rules
- **Must** Name every mark in the key, in the words of the product.
- **Must** Join neighbouring half hours into one block. Because a row of squares reads as a code to crack.
- **Must** Keep the hours in view above the rows.
- **Should** Offer it as a second view. Start on the list.
- **Never** Make height mean something inside a row as well.

## Accessibility
- The handle is a slider with the time as its value. Each row reads its blocks as text.

## Edge cases
| Scenario | Fix |
|---|---|
| Narrow screen | Scrolls sideways, names stay in place |
| Ends too early | The time turns red and the row says what is missing |

## API
| Prop | Type | Default |
|---|---|---|
| `rows` | `{ id, title, note, from, to, blocks, bad }[]` | `required` |
| `band` | `{ from, to, label }` | `n/a` |
| `words` | `{ span, block, end }` | `required` |
| `onEnd` | `(id, to) => void` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-indigo` | #6647f0 | #b38cff |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-line-soft` | #f0f0f0 | #222222 |
| `--k-red-tx` | #c62a2f | #ff968c |

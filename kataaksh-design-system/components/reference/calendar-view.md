---
title: "Calendar view"
slug: calendar-view
group: Work
origin: derived
summary: "Tasks on the days they are due."
related: [date-picker, timeline, task-card]
---

# Calendar view

Tasks on the days they are due.

## Styles
- Seven columns, hairline grid, day number top left. Today's number sits in an ink circle.
- Tasks are 22px chips: status icon and name on a light tint, two per day, then "+3".

## Usage
### Use
- Planning a month or a campaign.
### Not for
- Overlapping work over several days: use **Timeline**.

## Rules
- **Must** Open the full day from "+3".
- **Must** Let people drag a chip to another day.
- **Never** Colour whole days.

## Accessibility
- Real table with day names as headers. Offer the same data as a list.

## Edge cases
| Scenario | Fix |
|---|---|
| Phone | Show a week as a list |

## API
| Prop | Type | Default |
|---|---|---|
| `tasks` | `Task[]` | `required` |
| `month` | `Date` | `today` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-soft` | #f0f0f0 | #222222 |
| `--k-ink` | #202020 | #eeeeee |
| `--k-blue-bg` | #e9f4ff | rgb(0 145 255 / .18) |
| `--k-r-tag` | 6px | same |

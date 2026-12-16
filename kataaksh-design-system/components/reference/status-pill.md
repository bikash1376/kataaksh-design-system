---
title: "Status pill"
slug: status-pill
group: Display
origin: measured
summary: "Shows where a task stands, with a colour, a shape and a word."
related: [priority-flag, task-row, board]
---

# Status pill

Shows where a task stands, with a colour, a shape and a word.

## Styles
- Solid `--k-*-solid` fill, white 11px/600 capitals, radius 6. 24px in group headers, 18px inline.
- Open is a grey tint with dark text and a dashed ring.
- Icon only in rows: 16px in the bright `fill` shade.

## Usage
### Use
- Group headers, inline task mentions, task detail.
### Not for
- Categories: use **Tag**.

## Rules
- **Must** Pair every colour with its icon shape. Because red and green look alike to many people.
- **Must** Use the `solid` shade behind white text.
- **Should** Keep a workflow to seven statuses or fewer.
- **Never** Use status colours for anything but status.

## Accessibility
- The row icon is a button labelled "Status: In progress. Change".

## Edge cases
| Scenario | Fix |
|---|---|
| Custom status name over 20 characters | Truncate and show a tooltip |

## API
| Prop | Type | Default |
|---|---|---|
| `status` | `open \| progress \| review \| done \| blocked` | `open` |
| `size` | `sm \| md` | `md` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-done-fill` | #30a46c | same |
| `--k-done-solid` | #1b7f4f | same |
| `--k-progress-fill` | #0091ff | same |
| `--k-progress-solid` | #0070d1 | same |
| `--k-review-solid` | #8f3fb8 | same |
| `--k-blocked-solid` | #cd2b31 | same |
| `--k-r-tag` | 6px | same |

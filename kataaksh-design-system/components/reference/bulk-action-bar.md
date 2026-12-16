---
title: "Bulk action bar"
slug: bulk-action-bar
group: Work
origin: derived
summary: "Actions for everything that is ticked."
related: [data-table, task-list, toast]
---

# Bulk action bar

Actions for everything that is ticked.

## Styles
- Floats at the bottom of the list: ink in both themes, radius 12. Count first, then two to four actions, then clear.
- The count morphs with Torph as rows are ticked.
- It rises 12px in 200ms when the first row is ticked.

## Usage
### Use
- Any list with checkboxes.
### Not for
- One row: use its own menu.

## Rules
- **Must** Offer Undo after every bulk change.
- **Must** Keep its 44px row under the list at all times, empty or not. Because nothing jumps when the bar comes or goes.
- **Never** Cover the last row.

## Accessibility
- A toolbar with a name. The count is announced.

## Edge cases
| Scenario | Fix |
|---|---|
| Selection runs past this page | "3 here, 48 in all. Select all 48" |

## API
| Prop | Type | Default |
|---|---|---|
| `count` | `number` | `required` |
| `actions` | `Action[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |

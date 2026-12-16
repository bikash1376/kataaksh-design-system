---
title: "Data table"
slug: data-table
group: Work
origin: derived
summary: "Rows you can sort, resize, hide, edit and select."
related: [table, task-list, bulk-action-bar]
---

# Data table

Rows you can sort, resize, hide, edit and select.

## Styles
- 40px rows, 13px headers, hairlines between rows. The sorted header is ink and has an arrow.
- Selected rows use `--k-indigo-bg`. The drag line between headers turns blue.

## Usage
### Use
- Dense work lists, admin pages.
### Not for
- Reading only: use **Table**.

## Rules
- **Must** Sorting goes up, down, then off.
- **Must** Edit in place: Enter saves, Escape cancels.
- **Must** Keep the name column. All others can be hidden.
- **Should** Save each person's columns and widths.

## Accessibility
- `aria-sort` on headers. Columns resize with arrow keys. Sideways scroll sits in a labelled region.

## Edge cases
| Scenario | Fix |
|---|---|
| Thousands of rows | Draw only the visible ones, with TanStack Table and Virtual |

## API
| Prop | Type | Default |
|---|---|---|
| `rows, columns` | `T[], Column[]` | `required` |
| `onEdit` | `(id, patch) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-soft` | #f0f0f0 | #222222 |
| `--k-indigo-bg` | #f0f1ff | rgb(102 71 240 / .26) |
| `--k-blue` | #0091ff | same |
| `--k-bg-soft` | #f9f9f9 | #181818 |

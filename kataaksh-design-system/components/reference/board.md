---
title: "Board"
slug: board
group: Work
origin: measured
summary: "Tasks in columns by status, moved by dragging."
related: [task-card, status-pill]
---

# Board

Tasks in columns by status, moved by dragging.

## Styles
- Columns 280px, 12px gap, `--k-bg-soft` fill, radius 12. Header: status pill, count, add.
- Cards sit 8px apart. The drop target shows a dashed outline.

## Usage
### Use
- Seeing what is stuck.
### Not for
- Comparing dates or fields: use **Task list**.

## Rules
- **Must** Save the order inside a column.
- **Must** Update the count while dragging.
- **Should** Offer a limit per column, and tint the count amber above it.

## Accessibility
- Announce moves: "Fix login, moved to In review, position 2 of 4".

## Edge cases
| Scenario | Fix |
|---|---|
| Many columns | Scroll sideways inside the board, never the page |

## API
| Prop | Type | Default |
|---|---|---|
| `columns` | `Column[]` | `required` |
| `onMove` | `(id, to, index) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-r-card` | 12px | same |
| `--k-space-3` | 12px | same |

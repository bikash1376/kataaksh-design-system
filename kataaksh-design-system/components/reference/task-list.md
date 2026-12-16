---
title: "Task list"
slug: task-list
group: Work
origin: measured
summary: "Tasks grouped by status, with shared columns."
related: [task-row, board, filter-bar]
---

# Task list

Tasks grouped by status, with shared columns.

## Styles
- Column header 13px `--k-ink-3`. Group header: chevron, status pill, count.
- A group opens and closes on its height in 250ms. Its count morphs with Torph.
- Group gap 24px. "Add task" closes every group.

## Usage
### Use
- The default view of a list.
### Not for
- Seeing flow between stages: use **Board**.

## Rules
- **Must** Order groups by workflow, with the most active first.
- **Must** Add a task in place, with Enter to add the next one.
- **Should** Render only visible rows past 100.

## Accessibility
- Group titles and "Add task" sit in rows of their own. A button straight inside a row group is skipped by screen readers.
- The group header is a button with `aria-expanded`.

## Edge cases
| Scenario | Fix |
|---|---|
| Empty group | Keep the header and "Add task" |
| Moving a task between groups | Animate the row to its new place with `layout` |

## API
| Prop | Type | Default |
|---|---|---|
| `groups` | `TaskGroup[]` | `required` |
| `groupBy` | `status \| assignee \| priority` | `status` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-3` | #6b6b6b | #939393 |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-space-6` | 24px | same |

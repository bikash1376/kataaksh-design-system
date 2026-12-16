---
title: "Task row"
slug: task-row
group: Work
origin: measured
summary: "One task on one line. The core of the product."
related: [task-list, status-pill, priority-flag]
---

# Task row

One task on one line. The core of the product.

## Styles
- 36px high, 14px ink name, `--k-line-soft` hairline below.
- Order: status icon, name, subtask count, then assignee, due, priority, tags in fixed columns.
- Hover: `--k-bg-soft`, reveals checkbox, rename and more.
- Overdue date in `--k-blocked-solid`.

## Usage
### Use
- Lists, search results, My work.
### Not for
- Reading the full task: open the detail in a **Sheet**.

## Rules
- **Must** Keep columns aligned between groups. Because people scan down, not across.
- **Must** Edit each cell in place, with the keyboard too.
- **Never** Strike through a finished task. The tick is enough.
- **Never** Wrap the name to a second line. Truncate it.

## Accessibility
- Use a real table or `role="grid"`. Enter opens the row, Space selects it.

## Edge cases
| Scenario | Fix |
|---|---|
| Subtasks | Indent 24px per level, stop at three levels |
| Under 768px | Keep status, name, assignee and flag |

## API
| Prop | Type | Default |
|---|---|---|
| `task` | `Task` | `required` |
| `onChange` | `(patch) => void` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-soft` | #f0f0f0 | #222222 |
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-ink` | #202020 | #eeeeee |
| `--k-blocked-solid` | #cd2b31 | same |

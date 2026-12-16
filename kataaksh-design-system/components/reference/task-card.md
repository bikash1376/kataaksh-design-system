---
title: "Task card"
slug: task-card
group: Work
origin: measured
summary: "One task on a board."
related: [board, card, avatar]
---

# Task card

One task on a board.

## Styles
- White, 1px `--k-line`, radius 8, 12px padding, 264px wide.
- Name up to three lines, then flag, date and tags. Assignee bottom right.
- Hover: the border darkens, and quick actions appear in the top right corner.

## Usage
### Use
- Board columns and calendar previews.
### Not for
- Lists: use **Task row**.

## Rules
- **Must** Show only fields that have a value.
- **Should** Cap the cover image at 120px high.

## Accessibility
- Draggable by keyboard: Space lifts, arrows move, Space drops.

## Edge cases
| Scenario | Fix |
|---|---|
| Dragging | 2 degree tilt, pop shadow, dashed space left behind |

## API
| Prop | Type | Default |
|---|---|---|
| `task` | `Task` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-shadow-raise` | 0 1px 2px rgb(13 21 48 / .05), 0 0 0 1px rgb(0 0 0 / .06) | 0 1px 2px rgb(0 0 0 / .4), 0 0 0 1px rgb(255 255 255 / .08) |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-r-control` | 8px | same |

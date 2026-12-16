---
title: "View toolbar"
slug: view-toolbar
group: Work
origin: measured
summary: "Small pills that change the view you are looking at."
related: [view-settings, filter-bar, saved-views]
---

# View toolbar

Small pills that change the view you are looking at.

## Styles
- 28px pills, full radius, 1px border, 13px/500, 14px icon. On: `--k-indigo-bg` and `--k-indigo-tx`, no border.
- Grouping and subtasks on the left. Undo and an orange Save view slide in on the right after a change.

## Usage
### Use
- Grouping, subtasks, only my tasks.
### Not for
- Going to another view: use **View tabs**.

## Rules
- **Must** Write the state in the pill: "Group: Status".
- **Must** Show Save view only when something differs from what is saved.
- **Should** Use an icon alone only for search, filter and settings, with a tooltip.

## Accessibility
- `role="toolbar"`. On and off pills use `aria-pressed`.

## Edge cases
| Scenario | Fix |
|---|---|
| No room | Pills wrap to a second row |

## API
| Prop | Type | Default |
|---|---|---|
| `value` | `ViewState` | `required` |
| `onSave` | `(v) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-indigo-bg` | #f0f1ff | rgb(102 71 240 / .26) |
| `--k-indigo-tx` | #5a3fd6 | #bba6ff |
| `--k-orange-bg` | #fff0e6 | rgb(252 109 45 / .18) |
| `--k-orange-tx` | #b4440a | #fb9e79 |
| `--k-line` | #e8e8e8 | #2a2a2a |

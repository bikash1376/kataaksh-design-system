---
title: "Checkbox"
slug: checkbox
group: Selection
origin: derived
summary: "Picks any number of items."
related: [task-row, switch]
---

# Checkbox

Picks any number of items.

## Styles
- 16px square, radius 4, 1.5px border. Checked: ink fill, white tick.
- Ticked, the line draws itself from the left in 180ms. Some but not all ticked is a dash, never a tick.

## Usage
### Use
- Bulk selection, checklists, multiple choice.
### Not for
- Completing a task: use the round status control in a **Task row**.
- An instant setting: use **Switch**.

## Rules
- **Must** Make the label part of the hit area.
- **Should** Use the mixed state when only some children are selected.

## Accessibility
- Space toggles. The mixed state sets `aria-checked="mixed"`.

## Edge cases
| Scenario | Fix |
|---|---|
| Select all with filters on | Select only what is visible, and say how many |

## API
| Prop | Type | Default |
|---|---|---|
| `checked` | `boolean \| "indeterminate"` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-r-chip` | 4px | same |

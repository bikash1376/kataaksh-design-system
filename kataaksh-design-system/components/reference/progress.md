---
title: "Progress"
slug: progress
group: Feedback
origin: derived
summary: "Shows how much is done."
related: [slider, stat]
---

# Progress

Shows how much is done.

## Styles
- 6px bar, `--k-bg-mute` track, green for tasks, ink for uploads. Or a 16px ring.

## Usage
### Use
- Subtasks done, uploads, sprints.
### Not for
- Unknown length: use a spinner.

## Rules
- **Must** Pair it with numbers: "4 of 9".
- **Never** Move backwards without saying why.

## Accessibility
- `role="progressbar"` with value, min and max.

## Edge cases
| Scenario | Fix |
|---|---|
| Scope grew | Show the new total in the label |

## API
| Prop | Type | Default |
|---|---|---|
| `value, max` | `number` | `0, 100` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-done-fill` | #30a46c | same |
| `--k-bg-mute` | #f0f0f0 | #262626 |

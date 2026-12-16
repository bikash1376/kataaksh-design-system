---
title: "Priority flag"
slug: priority-flag
group: Display
origin: measured
summary: "A coloured flag and a word for how soon something matters."
related: [status-pill, task-row]
---

# Priority flag

A coloured flag and a word for how soon something matters.

## Styles
- 16px solid flag. Urgent red, High amber, Normal indigo, Low grey. The word stays in `--k-ink-2`.

## Usage
### Use
- Task rows, cards and filters.
### Not for
- Deadlines: show the date.

## Rules
- **Must** Show the word at least once in view: column, tooltip or detail.
- **Should** Leave the cell empty when no priority is set.
- **Never** Colour the word. Because amber text is unreadable on white.

## Accessibility
- A flag on its own needs `aria-label="Priority: High"`.

## Edge cases
| Scenario | Fix |
|---|---|
| Most tasks are urgent | Suggest reviewing priorities; do not add a fifth level |

## API
| Prop | Type | Default |
|---|---|---|
| `level` | `urgent \| high \| normal \| low` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-urgent` | #d93d42 | #f2676b |
| `--k-high` | #ffba18 | same |
| `--k-normal` | #3e63dd | #8d94f7 |
| `--k-low` | #838383 | #939393 |

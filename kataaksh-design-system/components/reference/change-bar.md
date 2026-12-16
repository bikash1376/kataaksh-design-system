---
title: "Change bar"
slug: change-bar
group: Feedback
origin: derived
summary: "Where something is now, and where it will be."
related: [progress, meter, schedule]
---

# Change bar

Where something is now, and where it will be.

## Styles
- 10px bar. Grey is now, indigo is what gets added, red stripes are what will be missing.
- The number now is on the left, the number then on the right. Red when it falls short.

## Usage
### Use
- Batteries, stock, savings, storage after an import.
### Not for
- Work already done: use **Progress**.
- Use against a limit: use **Meter**.

## Rules
- **Must** Write both numbers. The colours never stand alone.
- **Should** Put bars under each other at the same width, so they compare.

## Accessibility
- One image with a sentence: "22% now, 90% by morning".

## Edge cases
| Scenario | Fix |
|---|---|
| Falls short | Red stripes up to the goal, and the row says by how much |

## API
| Prop | Type | Default |
|---|---|---|
| `now, then, goal` | `number` | `required` |
| `label` | `string` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-indigo` | #6647f0 | #b38cff |
| `--k-ink-faint` | #838383 | #7b7b7b |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-blocked-fill` | #e5484d | #f2676b |

---
title: "Timeline"
slug: timeline
group: Data
origin: derived
summary: "Tasks as bars across days."
related: [board, date-picker]
---

# Timeline

Tasks as bars across days.

## Styles
- Day columns 40px, rows 36px. Bars 24px, radius 6, in the status tint with dark text. Today is a 1px red line.

## Usage
### Use
- Overlaps and dependencies.
### Not for
- A list of deadlines: use **Task list**.

## Rules
- **Must** Drag the middle to move and the edge to resize.
- **Should** Draw dependencies as 1px grey elbows, red when broken.

## Accessibility
- Offer the same data as a list.

## Edge cases
| Scenario | Fix |
|---|---|
| Task without dates | List it on the left, ready to drag in |

## API
| Prop | Type | Default |
|---|---|---|
| `tasks` | `Task[]` | `required` |
| `scale` | `day \| week \| month` | `day` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-blue-bg` | #e9f4ff | rgb(0 145 255 / .18) |
| `--k-green-bg` | #e9f9ee | rgb(48 164 108 / .2) |
| `--k-urgent` | #d93d42 | #f2676b |
| `--k-line-soft` | #f0f0f0 | #222222 |

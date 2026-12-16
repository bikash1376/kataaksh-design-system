---
title: "Skeleton"
slug: skeleton
group: Feedback
origin: derived
summary: "Holds the space while content loads."
related: [progress, ai-text]
---

# Skeleton

Holds the space while content loads.

## Styles
- `--k-bg-mute` bars in the shape of what is coming: rows, card, text or board.
- One light band crosses every bar at once, in 750ms, with `k-sheen`. >> it moves faster than a pulse, so the wait feels shorter

## Variants
| Variant | Where | Use it for | How it differs |
|---|---|---|---|
| **rows** | Product | A task list or table | 36px lines with dots at both ends |
| **card** | Product | Inside a dashboard card | Square and line, three times |
| **text** | Product | A doc or a long answer | A title and three lines |
| **board** | Product | A board | Columns with cards |

## Usage
### Use
- First load of a list or panel.
### Not for
- AI writing: use **AI text**.

## Rules
- **Must** Wait 200ms before showing it. Because a flash feels slower than nothing.
- **Must** Match the final size so nothing jumps.
- **Must** Keep the frame, title and toolbar real. Only the content is a skeleton.
- **Never** Colour the band. It is white in light, and faint white in dark.

## Accessibility
- `aria-busy="true"` on the region, bars hidden from screen readers.

## Edge cases
| Scenario | Fix |
|---|---|
| Over 10 seconds | Replace with a message and Retry |

## API
| Prop | Type | Default |
|---|---|---|
| `shape` | `rows \| card \| text \| board` | `rows` |
| `label` | `string` | `Loading` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-sheen` | #ffffff | rgb(255 255 255 / .33) |

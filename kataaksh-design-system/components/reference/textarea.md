---
title: "Textarea"
slug: textarea
group: Inputs
origin: derived
summary: "Several lines of plain text that grows as you type."
related: [input, prompt-input]
---

# Textarea

Several lines of plain text that grows as you type.

## Styles
- Same border and focus as Input. Starts at 3 lines, grows to 10, then scrolls.

## Usage
### Use
- Descriptions and comments.
### Not for
- Talking to AI: use **Prompt input**.

## Rules
- **Must** Keep what was typed if the request fails.
- **Should** Show a counter only for the last 20% of a limit.

## Accessibility
- Cmd or Ctrl + Enter submits. Enter adds a line.

## Edge cases
| Scenario | Fix |
|---|---|
| Very long paste | Stop growing at 10 lines and scroll inside |

## API
| Prop | Type | Default |
|---|---|---|
| `maxRows` | `number` | `10` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-r-control` | 8px | same |

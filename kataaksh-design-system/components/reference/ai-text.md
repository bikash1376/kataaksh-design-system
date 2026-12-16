---
title: "AI text"
slug: ai-text
group: AI
origin: measured
summary: "Marks words that AI is writing right now."
related: [message, badge]
---

# AI text

Marks words that AI is writing right now.

## Styles
- `k-ai-text` gradient. Add `k-shimmer` while generating.
- Once finished it becomes plain ink.

## Usage
### Use
- A field being filled, a title being suggested.
### Not for
- Anything a person wrote.

## Rules
- **Must** Return to ink when finished. Because the colour means "in progress", not "special".
- **Must** Say what it is doing: "Setting priority", not "Thinking".
- **Never** Use it on marketing headlines.

## Accessibility
- Announce the result once, not every word.

## Edge cases
| Scenario | Fix |
|---|---|
| Generation fails | Restore the old value and offer Retry |

## API
| Prop | Type | Default |
|---|---|---|
| `generating` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-grad-ai-text` | linear-gradient(90deg, #6647f0, #a43cb4 60%, #c9259f) | linear-gradient(90deg, #b38cff, #ff8af7 60%, #fb9e79) |

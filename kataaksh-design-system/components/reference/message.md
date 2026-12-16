---
title: "Message"
slug: message
group: AI
origin: measured
summary: "One turn in a conversation, from a person or from AI."
related: [prompt-input, avatar]
---

# Message

One turn in a conversation, from a person or from AI.

## Styles
- You: `--k-bg-soft` bubble, radius 12, right. AI: the AI tile, then plain text on the canvas.
- Task mentions are live: name underlined, then the status pill.

## Usage
### Use
- Ask Kataaksh, team chat.
### Not for
- Long documents: create a doc and link it.

## Rules
- **Must** Answer first, then the details.
- **Must** Link every claim to the task or doc it came from.
- **Should** Show actions on hover: copy, retry, create task.

## Accessibility
- A list with `role="log"`. Name the author in each message.

## Edge cases
| Scenario | Fix |
|---|---|
| Source was deleted | Say so next to the claim |

## API
| Prop | Type | Default |
|---|---|---|
| `from` | `you \| ai \| member` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-r-card` | 12px | same |

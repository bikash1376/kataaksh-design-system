---
title: "Tool call"
slug: tool-call
group: AI
origin: derived
summary: "One action AI took, and its result."
related: [reasoning, agent-card]
---

# Tool call

One action AI took, and its result.

## Styles
- Row with icon, verb, object and status. Radius 8, hairline border.
- Waiting for approval: two buttons inside the row.

## Usage
### Use
- Created a task, moved a date, sent a message.
### Not for
- Reading: use **Reasoning**.

## Rules
- **Must** Ask before anything others will see.
- **Must** Offer Undo once it is done.

## Accessibility
- Announce the final state only.

## Edge cases
| Scenario | Fix |
|---|---|
| Partly finished | Say what worked and what did not |

## API
| Prop | Type | Default |
|---|---|---|
| `state` | `running \| approval \| done \| failed` | `running` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-r-control` | 8px | same |
| `--k-done-fill` | #30a46c | same |

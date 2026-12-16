---
title: "Decision card"
slug: decision-card
group: Work
origin: derived
summary: "One suggestion, the reason, and a yes or no."
related: [agent-card, toast, tool-call]
---

# Decision card

One suggestion, the reason, and a yes or no.

## Styles
- Outline card, radius 12. What will happen, why, where it comes from. Dismiss, then Approve.
- The card closes on its real height once answered.

## Usage
### Use
- Agent suggestions, approvals, requests for access.
### Not for
- News that needs no answer: use a notification.

## Rules
- **Must** Write the title as the action: "Move the demo recording to Thursday".
- **Must** Always give a reason and a source.
- **Must** Offer Undo after either answer.

## Accessibility
- A list. After an answer, the toast says what changed.

## Edge cases
| Scenario | Fix |
|---|---|
| Someone else answered first | "Approved by Meera, 9:41" |

## API
| Prop | Type | Default |
|---|---|---|
| `title, reason, source` | `string` | `required` |
| `onApprove, onDismiss` | `() => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-ink-3` | #6b6b6b | #939393 |

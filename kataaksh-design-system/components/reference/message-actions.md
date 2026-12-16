---
title: "Message actions"
slug: message-actions
group: AI
origin: derived
summary: "Copy, rate or repeat an answer."
related: [message, toast]
---

# Message actions

Copy, rate or repeat an answer.

## Styles
- Four icon buttons under the answer: copy, good, bad, again.
- "Bad answer" asks one question with three short answers.

## Usage
### Use
- Under every finished AI answer.
### Not for
- While it is still writing: show Stop.

## Rules
- **Must** Ask for the reason only after a bad rating, and make it one press.
- **Never** Ask people to rate.

## Accessibility
- Rating buttons report pressed. Copying is announced.

## Edge cases
| Scenario | Fix |
|---|---|
| Copy is blocked | Select the text so people can copy it |

## API
| Prop | Type | Default |
|---|---|---|
| `onRate` | `(up \| down, reason?) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-bg-mute` | #f0f0f0 | #262626 |

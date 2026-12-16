---
title: "Toast"
slug: toast
group: Feedback
origin: derived
summary: "A brief confirmation with a way back."
related: [alert]
---

# Toast

A brief confirmation with a way back.

## Styles
- Ink fill, white 14px, radius 12, bottom centre. Leaves after 5s.

## Usage
### Use
- Task moved, link copied from a menu, undo.
### Not for
- Errors that need a decision: use **Alert** or **Dialog**.

## Rules
- **Must** Offer Undo for anything destructive.
- **Must** Pause the timer on hover and focus.
- **Should** Merge repeats: "3 tasks moved".

## Accessibility
- `role="status"`. Never move focus into it.

## Edge cases
| Scenario | Fix |
|---|---|
| Several at once | Stack three, collapse the rest |

## API
| Prop | Type | Default |
|---|---|---|
| `message` | `string` | `required` |
| `action` | `{ label, onClick }` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-r-card` | 12px | same |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |

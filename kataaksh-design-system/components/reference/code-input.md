---
title: "Code input"
slug: code-input
group: Inputs
origin: derived
summary: "Six digits from an email or an app."
related: [input, field]
---

# Code input

Six digits from an email or an app.

## Styles
- Six boxes, 40 by 48, radius 8, 20px/600 figures, with a gap in the middle. The active box has the blue ring.

## Usage
### Use
- Sign in, confirming a change.
### Not for
- Passwords or long keys: use **Input**.

## Rules
- **Must** Build it as one real field over drawn boxes. Because paste, autofill and screen readers then work as they should.
- **Must** Check the code as soon as the last digit is in.
- **Should** Offer "Send a new code" after 30 seconds.

## Accessibility
- One labelled field with `autocomplete="one-time-code"`.

## Edge cases
| Scenario | Fix |
|---|---|
| Wrong code | Keep the digits, say so under the field and select them |

## API
| Prop | Type | Default |
|---|---|---|
| `length` | `number` | `6` |
| `onDone` | `(code) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-blue` | #0091ff | same |
| `--k-bg-raise` | #ffffff | #1c1c1c |

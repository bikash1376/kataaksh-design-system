---
title: "Cookie notice"
slug: cookie-notice
group: Marketing
origin: derived
summary: "Asks about tracking, without blocking the page."
related: [toast, dialog]
---

# Cookie notice

Asks about tracking, without blocking the page.

## Styles
- White card bottom left, 360px, radius 12, pop shadow. One sentence and two equal buttons.

## Usage
### Use
- Only if the site uses optional cookies.
### Not for
- Sites with only essential cookies.

## Rules
- **Must** Make Reject and Accept the same size and style.
- **Never** Load trackers before an answer.

## Accessibility
- `role="region"` with a label. It does not trap focus.

## Edge cases
| Scenario | Fix |
|---|---|
| Choice changed later | Link to it from the footer |

## API
| Prop | Type | Default |
|---|---|---|
| `onChoice` | `(ok: boolean) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-r-card` | 12px | same |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |

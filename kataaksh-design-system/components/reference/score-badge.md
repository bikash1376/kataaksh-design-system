---
title: "Score badge"
slug: score-badge
group: Display
origin: derived
summary: "One score out of 100, and why."
related: [stat, popover, badge]
---

# Score badge

One score out of 100, and why.

## Styles
- Circle 36, 44 or 56px, 600 weight, tint and text from the status pairs: green from 70, amber from 40, red below.
- Pressing it opens the parts of the score, each with its own bar.

## Usage
### Use
- Readiness, quality, fit.
### Not for
- Counts: use **Badge** or **Stat**.

## Rules
- **Must** Always let people see how the score was made.
- **Must** Show unknown as a dashed circle with "?". Because zero and unknown are different facts.
- **Never** Use it for a person's performance.

## Accessibility
- The button says "Readiness 72 of 100. See why".

## Edge cases
| Scenario | Fix |
|---|---|
| One part is missing | List it as Unknown and leave it out of the total |

## API
| Prop | Type | Default |
|---|---|---|
| `score` | `number \| null` | `required` |
| `parts` | `Part[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-green-bg` | #e9f9ee | rgb(48 164 108 / .2) |
| `--k-green-tx` | #18794e | #5bd68c |
| `--k-amber-bg` | #fff6dd | rgb(255 186 24 / .15) |
| `--k-amber-tx` | #8f5400 | #f5c451 |
| `--k-red-bg` | #ffefef | rgb(229 72 77 / .18) |
| `--k-red-tx` | #c62a2f | #ff968c |

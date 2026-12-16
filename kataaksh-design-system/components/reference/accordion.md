---
title: "Accordion"
slug: accordion
group: Marketing
origin: measured
summary: "Questions that open to show an answer."
related: [pricing-card, tabs]
---

# Accordion

Questions that open to show an answer.

## Styles
- Rows with hairlines between, 16px/500 question, chevron right, 20px padding. The answer is 15px in `--k-ink-2`.
- Opens on its real height in 250ms with Motion (`Fold`). The chevron turns 180 degrees with it (`Turn`).
- Opens in 250ms. The chevron turns half way round.

## Usage
### Use
- Questions at the end of pricing and comparison pages.
### Not for
- Content most people need. Show it.

## Rules
- **Must** Write the question the way people ask it.
- **Must** Answer in the first sentence.
- **Should** Open the first one by default.

## Accessibility
- Buttons inside headings, with `aria-expanded` and `aria-controls`.

## Edge cases
| Scenario | Fix |
|---|---|
| Link to one question | Open it and scroll to it |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `{ q, a }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-ease-out` | cubic-bezier(.22, 1, .36, 1) | same |

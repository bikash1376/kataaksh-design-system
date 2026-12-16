---
title: "Steps"
slug: steps
group: Marketing
origin: derived
summary: "How to get from nothing to working, in order."
related: [split-section, timeline]
---

# Steps

How to get from nothing to working, in order.

## Styles
- Three or four columns under one hairline. The number is 14px/600 in `--k-ink-3`, title 18px/650, one sentence.

## Usage
### Use
- Setup, moving from another tool, a process with a real order.
### Not for
- Features that have no order: use **Icon list**.

## Rules
- **Must** Start each title with a verb.
- **Should** Say how long it takes, if that is known.

## Accessibility
- An ordered list.

## Edge cases
| Scenario | Fix |
|---|---|
| Mobile | Vertical, with the line on the left |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `{ title, text }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-3` | #6b6b6b | #939393 |

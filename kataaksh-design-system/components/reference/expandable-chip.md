---
title: "Expandable chip"
slug: expandable-chip
group: Marketing
origin: measured
summary: "A short name that opens into two lines of detail."
related: [accordion, icon-list, tag]
---

# Expandable chip

A short name that opens into two lines of detail.

## Styles
- Closed: 38px, full radius, `--k-bg-soft`, 15px/500, a 16px circled plus on the right. Hover: `--k-bg-mute` in 200ms.
- Open: grows to 330px with radius 19, text in `--k-ink-2`. The plus turns into a cross. One spring, 400ms.

## Usage
### Use
- Four to eight small points around one picture.
### Not for
- Questions and answers: use **Accordion**.
- Labels on a task: use **Tag**.

## Rules
- **Must** Open one at a time.
- **Must** Keep the detail to two short sentences.
- **Never** Hide something people need in order to decide.

## Accessibility
- A button with `aria-expanded`. It works with Enter and Space.

## Edge cases
| Scenario | Fix |
|---|---|
| Reduced motion | It opens at once |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `{ name, text }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-ink-2` | #646464 | #b4b4b4 |

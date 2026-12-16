---
title: "Input"
slug: input
group: Inputs
origin: derived
summary: "One line of typed text."
related: [field, combobox]
---

# Input

One line of typed text.

## Styles
- 32px in product, 40px in forms. White, 1px `--k-line-strong`, radius 8, 14px text (16px on mobile).
- Focus: blue border and a soft 3px blue ring. Invalid: red border, message below.
- Search variant: full radius, leading icon, shortcut on the right.

## Usage
### Use
- Names, titles, search.
### Not for
- Several lines: use **Textarea**.

## Rules
- **Must** Put it in a **Field** with a visible label. Because a placeholder disappears as soon as you type.
- **Must** Set the right `type` and `autocomplete`.
- **Should** Match the width to the expected answer.
- **Never** Show an error while someone is still typing.

## Accessibility
- Link help and error text with `aria-describedby`.
- Set `aria-invalid` when invalid.

## Edge cases
| Scenario | Fix |
|---|---|
| Pasted value with spaces | Trim on blur |
| Read only | `--k-bg-soft` fill, text stays selectable |

## API
| Prop | Type | Default |
|---|---|---|
| `type` | `text \| email \| search \| password \| url` | `text` |
| `invalid` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-blue` | #0091ff | same |
| `--k-blocked-solid` | #cd2b31 | same |
| `--k-r-control` | 8px | same |

---
title: "Select"
slug: select
group: Selection
origin: derived
summary: "Picks one from a short fixed list."
related: [combobox, radio-group]
---

# Select

Picks one from a short fixed list.

## Styles
- Looks like an Input with a chevron. Menu rows 32px, tick on the right.

## Usage
### Use
- Priority, role, sort order.
### Not for
- More than ten options: use **Combobox**.

## Rules
- **Must** Show icons when the options have them, such as status and priority.

## Accessibility
- Typing a letter jumps to the matching option.

## Edge cases
| Scenario | Fix |
|---|---|
| Long option | Truncate in the trigger, show in full in the menu |

## API
| Prop | Type | Default |
|---|---|---|
| `options` | `Option[]` | `required` |
| `value` | `string` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-r-control` | 8px | same |

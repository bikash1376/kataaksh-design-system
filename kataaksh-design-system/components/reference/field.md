---
title: "Field"
slug: field
group: Inputs
origin: derived
summary: "A label, a control and its help or error text."
related: [input, select, checkbox]
---

# Field

A label, a control and its help or error text.

## Styles
- Label 14px/500, 6px gap, control, 6px gap, help 13px in `--k-ink-2`.
- The error replaces the help text, in `--k-blocked-solid`, with an icon.

## Usage
### Use
- Around every form control.
### Not for
- Around a filter chip or inline rename.

## Rules
- **Must** Keep the label visible.
- **Must** Say how to fix it: "Use 8 characters or more".
- **Should** Mark optional fields rather than required ones.

## Accessibility
- Connect the label with `htmlFor` and `id`.

## Edge cases
| Scenario | Fix |
|---|---|
| Two errors at once | Show the first one to fix |

## API
| Prop | Type | Default |
|---|---|---|
| `label` | `string` | `required` |
| `error` | `string` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-blocked-solid` | #cd2b31 | same |

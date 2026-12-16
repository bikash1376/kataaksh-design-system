---
title: "Switch"
slug: switch
group: Selection
origin: derived
summary: "Turns a setting on or off straight away."
related: [checkbox]
---

# Switch

Turns a setting on or off straight away.

## Styles
- 36 by 20px, 16px thumb, exactly 2px of track around it in both states. Small: 28 by 16, 12px thumb.
- The thumb slides on a Motion spring: 300ms, bounce .15.
- Off `--k-line-strong`, on `--k-ink`. The thumb slides its own width in 200ms.
- Whole pixels only. >> shadcn's 18.4px track leaves an uneven edge

## Usage
### Use
- Settings that apply at once.
### Not for
- Forms with a Save button: use **Checkbox**.

## Rules
- **Must** Name the thing, not the state: "Email me a daily summary".
- **Must** Move back and explain if saving fails.
- **Never** Use green for on. Because green means done.

## Accessibility
- Use `role="switch"` with `aria-checked`.

## Edge cases
| Scenario | Fix |
|---|---|
| Setting controlled by an admin | Disable it and say who can change it |

## API
| Prop | Type | Default |
|---|---|---|
| `checked` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-dur` | 200ms | same |

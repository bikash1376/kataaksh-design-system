---
title: "Icon button"
slug: icon-button
group: Actions
origin: measured
summary: "A square button for a known action where a label would repeat itself."
related: [button, tooltip]
---

# Icon button

A square button for a known action where a label would repeat itself.

## Styles
- Square: 24, 28 or 32px, radius 6 to 8, 16px icon in `--k-ink-2`.
- Hover `--k-bg-mute` and ink icon. Active view: `--k-bg-select`.

## Usage
### Use
- Toolbars, row actions, closing a panel.
### Not for
- The main action of a page: use **Button**.

## Rules
- **Must** Give it an `aria-label` and a tooltip with the shortcut.
- **Should** Reveal row actions on hover and on keyboard focus.
- **Never** Use an icon people have to guess. Add a label instead.

## Accessibility
- Reveal on `:focus-within` too, not only on hover.

## Edge cases
| Scenario | Fix |
|---|---|
| Touch screen without hover | Show the overflow button at all times |

## API
| Prop | Type | Default |
|---|---|---|
| `label` | `string` | `required` |
| `size` | `24 \| 28 \| 32` | `28` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-bg-select` | #eaeaea | #2c2c2c |
| `--k-r-control` | 8px | same |

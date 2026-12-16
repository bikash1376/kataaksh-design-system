---
title: "Popover"
slug: popover
group: Overlays
origin: derived
summary: "A small panel attached to the thing you pressed."
related: [dropdown-menu, tooltip]
---

# Popover

A small panel attached to the thing you pressed.

## Styles
- `--k-bg-raise`, radius 12, 8px padding, pop shadow with ring. 6px from the trigger.
- Opens below. Line up its left edge with a field or button; centre it on anything tiny, like a number or a badge.
- It grows from the trigger: 95% to 100% with a fade, from the edge that touches it. See **Motion**.

## Usage
### Use
- Pickers and quick edits.
### Not for
- A list of actions: use **Dropdown menu**.
- Explaining a word or a plan feature: use **Help term**.

## Rules
- **Must** Save as people choose. No Save button.

## Accessibility
- Focus moves in on open and back on close.

## Edge cases
| Scenario | Fix |
|---|---|
| Close to the screen edge | Flip, then shift |

## API
| Prop | Type | Default |
|---|---|---|
| `side` | `top \| bottom \| left \| right` | `bottom` |
| `align` | `start \| center \| end` | `center` |
| `sideOffset` | `number` | `6` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-r-card` | 12px | same |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |

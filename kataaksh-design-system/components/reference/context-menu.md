---
title: "Context menu"
slug: context-menu
group: Overlays
origin: derived
summary: "Right-click, or press and hold, for actions on one thing."
related: [dropdown-menu, icon-button]
---

# Context menu

Right-click, or press and hold, for actions on one thing.

## Styles
- Same look as **Dropdown menu**, opened at the pointer.

## Usage
### Use
- Rows, cards and files in the product.
### Not for
- Websites. People expect the browser's own menu there.

## Rules
- **Must** Everything in it is also in a visible menu. Because many people never right-click.
- **Must** Put delete last, after a line, in red.

## Accessibility
- Opens with Shift+F10 too. Arrow keys move, Escape closes.

## Edge cases
| Scenario | Fix |
|---|---|
| Several rows are selected | The actions apply to all, and say so |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `Item[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-red-tx` | #c62a2f | #ff968c |

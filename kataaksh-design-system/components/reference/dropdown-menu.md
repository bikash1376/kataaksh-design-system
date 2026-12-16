---
title: "Dropdown menu"
slug: dropdown-menu
group: Overlays
origin: derived
summary: "A list of actions for one thing."
related: [popover, command]
---

# Dropdown menu

A list of actions for one thing.

## Styles
- `--k-bg-raise`, radius 12, 4px padding. Rows 32px, radius 8, icon, label, shortcut.
- Opens 6px below, left edges lined up. From a button at the right end of a row, line up the right edges.
- Destructive rows sit last, after a divider, in `--k-blocked-solid`.

## Usage
### Use
- Row actions, account menu, create menu.
### Not for
- Picking a value: use **Select**.

## Rules
- **Must** Group by job, with at most three groups.
- **Should** Show shortcuts so people can learn them.

## Accessibility
- Arrow keys move, letters jump, Escape closes.

## Edge cases
| Scenario | Fix |
|---|---|
| Right click on a row | Open the same menu at the pointer |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `MenuItem[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-r-card` | 12px | same |

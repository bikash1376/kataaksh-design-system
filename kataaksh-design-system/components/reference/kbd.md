---
title: "Kbd"
slug: kbd
group: Display
origin: derived
summary: "Shows a keyboard shortcut."
related: [tooltip, command]
---

# Kbd

Shows a keyboard shortcut.

## Styles
- 18px high, `--k-bg-mute` fill, radius 4, 11px.

## Usage
### Use
- Tooltips, menus and search.
### Not for
- Marketing decoration.

## Rules
- **Must** Show the keys for the person's system: ⌘ on Mac, Ctrl on Windows.

## Accessibility
- Put the shortcut in `aria-keyshortcuts` on the control.

## Edge cases
| Scenario | Fix |
|---|---|
| Touch device | Hide it |

## API
| Prop | Type | Default |
|---|---|---|
| `keys` | `string[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-r-chip` | 4px | same |
| `--k-font-mono` | "Sometype Mono", ui-monospace, monospace | same |

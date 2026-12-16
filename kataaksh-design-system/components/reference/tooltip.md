---
title: "Tooltip"
slug: tooltip
group: Overlays
origin: derived
summary: "Names an icon or shows a shortcut."
related: [kbd, icon-button]
---

# Tooltip

Names an icon or shows a shortcut.

## Styles
- Ink fill, white 12px, radius 6, 500ms delay. No delay between neighbours.

## Usage
### Use
- Icon buttons and truncated names.
### Not for
- Anything people need in order to finish, because touch has no hover.

## Rules
- **Must** Keep it under six words.

## Accessibility
- Shows on focus too. Link with `aria-describedby`.

## Edge cases
| Scenario | Fix |
|---|---|
| Disabled button | Wrap it so the tooltip still shows |

## API
| Prop | Type | Default |
|---|---|---|
| `label` | `string` | `required` |
| `keys` | `string[]` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-r-tag` | 6px | same |

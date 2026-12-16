---
title: "Command"
slug: command
group: Overlays
origin: derived
summary: "Find or do anything from the keyboard."
related: [dropdown-menu, kbd]
---

# Command

Find or do anything from the keyboard.

## Styles
- 560px, radius 20, 48px input, rows 36px. Opens with ⌘K in 160ms.
- An empty query shows recent items. Typing mixes tasks, docs, people and actions.

## Usage
### Use
- Global search and navigation.
### Not for
- The only way to reach a feature.

## Rules
- **Must** Keep the first result selected so Enter always works.
- **Must** Show where a result lives: "in Website".
- **Should** Offer "Ask Kataaksh" as the last row.

## Accessibility
- Combobox pattern. Announce the number of results.

## Edge cases
| Scenario | Fix |
|---|---|
| Nothing found | Offer to create a task with that name |

## API
| Prop | Type | Default |
|---|---|---|
| `open` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-r-panel` | 20px | same |
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-bg-mute` | #f0f0f0 | #262626 |

---
title: "Combobox"
slug: combobox
group: Inputs
origin: derived
summary: "Type to filter a known list, then pick."
related: [select, avatar, tag]
---

# Combobox

Type to filter a known list, then pick.

## Styles
- Input on top, list in a popover. Rows 32px, radius 6, tick on the right when chosen.
- People rows lead with a 20px avatar.

## Usage
### Use
- Assignees, tags, lists of more than ten.
### Not for
- Fewer than seven fixed options: use **Select**.

## Rules
- **Must** Put the current user first in people lists.
- **Must** Offer "Create 'name'" when nothing matches and creating is allowed.

## Accessibility
- Follow the ARIA combobox pattern: arrows move, Enter picks, Escape closes.

## Edge cases
| Scenario | Fix |
|---|---|
| No match, creating not allowed | "No people called 'Ash'" |

## API
| Prop | Type | Default |
|---|---|---|
| `options` | `Option[]` | `required` |
| `multiple` | `boolean` | `false` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-shadow-pop` | 0 0 0 1px rgb(0 0 0 / .08), 0 2px 5px -1px rgb(13 21 48 / .12), 0 12px 24px -6px rgb(13 21 48 / .12) | 0 0 0 1px rgb(255 255 255 / .09), 0 18px 44px rgb(0 0 0 / .6) |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-r-card` | 12px | same |

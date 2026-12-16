---
title: "Bottom sheet"
slug: bottom-sheet
group: Overlays
origin: derived
summary: "A menu or short task at the thumb, on a phone."
related: [sheet, dropdown-menu, bottom-bar]
---

# Bottom sheet

A menu or short task at the thumb, on a phone.

## Styles
- Rises from the bottom, top corners 20, small grab bar, 48px rows with 16px text.

## Usage
### Use
- Pickers and menus under 640px.
### Not for
- Wide screens: use **Dropdown menu** or **Popover**.

## Rules
- **Must** Leave part of the page visible above it.
- **Must** Keep clear of the phone's home bar.

## Accessibility
- A dialog with a title. Focus stays inside, Escape and a tap outside close it.

## Edge cases
| Scenario | Fix |
|---|---|
| Long content | Stop at 85% of the height and scroll inside |

## API
| Prop | Type | Default |
|---|---|---|
| `title` | `string` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |

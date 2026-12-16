---
title: "Bottom bar"
slug: bottom-bar
group: Navigation
origin: derived
summary: "The main places in the app, on a phone."
related: [app-rail, sidebar, bottom-sheet]
---

# Bottom bar

The main places in the app, on a phone.

## Styles
- 56px high plus the home bar area. Five equal items: 20px icon, 11px label. The AI tile sits in the middle and opens Ask.

## Usage
### Use
- The product under 768px.
### Not for
- Websites: use the menu in the **Navbar**.

## Rules
- **Must** Always show the labels.
- **Must** Pressing the current item scrolls to the top.

## Accessibility
- A `nav` with `aria-current="page"`. Unread counts are read out.

## Edge cases
| Scenario | Fix |
|---|---|
| The keyboard is open | Hide the bar |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `NavItem[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-ink-3` | #6b6b6b | #939393 |
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-line` | #e8e8e8 | #2a2a2a |

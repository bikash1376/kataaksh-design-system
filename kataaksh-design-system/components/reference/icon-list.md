---
title: "Icon list"
slug: icon-list
group: Marketing
origin: measured
summary: "Smaller features, each in a name and a line."
related: [app-grid, feature-card]
---

# Icon list

Smaller features, each in a name and a line.

## Styles
- Three columns, 40px gaps, no boxes. 20px icon left, 14px/600 name, 14px line in `--k-ink-2`.

## Usage
### Use
- "Plus everything else" near the end of a page.
### Not for
- The main features: use **Split section**.

## Rules
- **Must** Keep it to six or nine items, so rows stay full.
- **Never** Put the icons in tinted squares.

## Accessibility
- A list. Icons are hidden from screen readers.

## Edge cases
| Scenario | Fix |
|---|---|
| Mobile | One column, icon still on the left |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `{ icon, title, text }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-ink-2` | #646464 | #b4b4b4 |

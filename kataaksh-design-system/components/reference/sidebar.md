---
title: "Sidebar"
slug: sidebar
group: Work
origin: measured
summary: "Spaces, lists and people inside one product."
related: [app-rail, badge]
---

# Sidebar

Spaces, lists and people inside one product.

## Styles
- 232px, `--k-bg-soft`, hairline on the right. Rows 30px, radius 8, 14px.
- Selected: `--k-bg-select`, ink text. Unread: weight 600 and a count.
- Children sit on a 1px guide line, indented 20px.
- Hover: row tint, and one or two actions appear where the count was.

## Usage
### Use
- The main navigation of the workspace.
### Not for
- Filters: use **Filter bar**.

## Rules
- **Must** Bold means unread and nothing else.
- **Should** Let people reorder, pin and hide.

## Accessibility
- Tree rows take arrow keys: right opens, left closes.

## Edge cases
| Scenario | Fix |
|---|---|
| Long space name | Truncate, tooltip after 500ms |

## API
| Prop | Type | Default |
|---|---|---|
| `sections` | `Section[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-bg-select` | #eaeaea | #2c2c2c |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-r-control` | 8px | same |

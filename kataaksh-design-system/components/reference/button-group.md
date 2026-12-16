---
title: "Button group"
slug: button-group
group: Actions
origin: measured
summary: "Two or more related actions joined into one control."
related: [button, dropdown-menu]
---

# Button group

Two or more related actions joined into one control.

## Styles
- Shared 1px border, radius 8 on the outside corners, hairline between the parts.
- Split button: the action, then a chevron that opens its variants.

## Usage
### Use
- New task plus other things you can create.
### Not for
- Switching a view: use **Segmented control**.

## Rules
- **Must** Keep every part the same height and variant.
- **Never** Join unrelated actions because they sit close together.

## Accessibility
- Give the chevron its own label: "More create options".

## Edge cases
| Scenario | Fix |
|---|---|
| Narrow screen | Collapse into one button with a menu |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `Action[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-r-control` | 8px | same |

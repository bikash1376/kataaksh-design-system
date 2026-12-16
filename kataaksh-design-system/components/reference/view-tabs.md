---
title: "View tabs"
slug: view-tabs
group: Work
origin: measured
summary: "Switches how the same tasks are shown."
related: [tabs, segmented-control]
---

# View tabs

Switches how the same tasks are shown.

## Styles
- 36px row. Each view: 20px coloured tile with a white icon, then its name at 14px/500.
- Active: ink text with a 2px ink line on the bottom border. Others `--k-ink-2`.

## Usage
### Use
- List, board, calendar and docs for one space.
### Not for
- Different settings pages: use **Tabs**.

## Rules
- **Must** Keep the tile colour fixed per view type.
- **Should** The new view floats up 8px and fades in, 250ms.
- **Should** Put shared views left of the divider and personal views right.

## Accessibility
- Use `role="tablist"`. Arrow keys move.

## Edge cases
| Scenario | Fix |
|---|---|
| Too many to fit | The rest go into a "3 more" menu |

## API
| Prop | Type | Default |
|---|---|---|
| `views` | `View[]` | `required` |
| `active` | `string` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-line` | #e8e8e8 | #2a2a2a |

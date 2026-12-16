---
title: "Tree"
slug: tree
group: Work
origin: derived
summary: "Spaces, folders and lists, opened level by level."
related: [sidebar, breadcrumb]
---

# Tree

Spaces, folders and lists, opened level by level.

## Styles
- 32px rows, 18px per level, a chevron that turns, then icon and name. Selected: `--k-bg-select`.
- Rows open and close on their height in 200ms. The chevron turns 90 degrees.

## Usage
### Use
- Picking where something lives.
### Not for
- Two levels: use grouped items in the **Sidebar**.

## Rules
- **Must** Remember what was open.
- **Should** Three levels at most.

## Accessibility
- `tree` and `treeitem` with levels. Right opens, left closes, up and down move.

## Edge cases
| Scenario | Fix |
|---|---|
| A folder is empty | Show "Empty" one level in |

## API
| Prop | Type | Default |
|---|---|---|
| `nodes` | `Node[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-select` | #eaeaea | #2c2c2c |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-ink-2` | #646464 | #b4b4b4 |

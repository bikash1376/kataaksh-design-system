---
title: "Bento grid"
slug: bento-grid
group: Marketing
origin: measured
summary: "Four features as tiles of different widths, each with working UI."
related: [feature-card, app-grid, split-section]
---

# Bento grid

Four features as tiles of different widths, each with working UI.

## Styles
- Five columns: 3 and 2, then 2 and 3. Gap 16, radius 20, `--k-bg-soft`, no border.
- Title 18px/650 and one sentence on top. The product is cut off by the lower right edge.

## Usage
### Use
- The middle of a feature page.
### Not for
- Features of equal weight: use **Icon list**.

## Rules
- **Must** Show a different part of the product in each tile.
- **Must** Keep it at four tiles. Two rows are enough.
- **Never** Give each tile its own colour.

## Accessibility
- Tiles are articles with headings. The demos are hidden from screen readers.

## Edge cases
| Scenario | Fix |
|---|---|
| Under 768px | One column, all the same height |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `Tile[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-soft` | #f9f9f9 | #181818 |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-2` | #646464 | #b4b4b4 |

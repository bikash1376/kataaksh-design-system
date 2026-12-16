---
title: "Gallery picker"
slug: gallery-picker
group: Overlays
origin: measured
summary: "Choose something by its picture."
related: [template-library, dialog, command, dashboard-grid]
---

# Gallery picker

Choose something by its picture.

## Styles
- A wide panel, radius 20. Title and search on top, types on the left, pictures on the right.
- Each tile: a small drawing on one `--k-app-*` colour, then icon, name and one line.
- Hover: the border darkens and a plus appears. Added: a green tick.

## Usage
### Use
- Dashboard cards, templates, views.
### Not for
- Choosing by name: use **Command**.
- Dozens of things from several sources: use **Template library**.

## Rules
- **Must** Draw each picture whole, at one size, inside its frame. Because a cropped picture explains nothing.
- **Must** Put the search field in focus when it opens.
- **Should** Use one shape of drawing for one kind of thing.

## Accessibility
- Tiles are buttons named by their title. Results are counted aloud.

## Edge cases
| Scenario | Fix |
|---|---|
| Nothing found | Say what was typed, and offer to clear it |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `GalleryItem[]` | `required` |
| `onPick` | `(id) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-shadow-card` | 0 4px 10px rgb(13 21 48 / .05) | 0 4px 10px rgb(0 0 0 / .4) |
| `--k-app-plum` | #ab4aba | same |

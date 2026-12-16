---
title: "App grid"
slug: app-grid
group: Marketing
origin: measured
summary: "The whole product as one ruled grid."
related: [feature-card]
---

# App grid

The whole product as one ruled grid.

## Styles
- Hairline grid with no gaps. Small cells: 24px icon over a 14px name in `--k-ink-2`. Large cells carry a wash and a live crop.
- Outer cells fade to white at the sides.

## Usage
### Use
- Showing breadth once.
### Not for
- Explaining a feature: use **Feature card**.

## Rules
- **Must** Give large cells to four products at most.
- **Should** Turn icon and name ink on hover.

## Accessibility
- Cells are links with visible names.

## Edge cases
| Scenario | Fix |
|---|---|
| Mobile | Two columns, large cells first |

## API
| Prop | Type | Default |
|---|---|---|
| `cells` | `Cell[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-wash-warm` | radial-gradient(120% 90% at 50% 0%, #fff0e6, transparent 70%) | radial-gradient(120% 90% at 50% 0%, rgb(252 109 45 / .18), transparent 70%) |
| `--k-wash-cool` | radial-gradient(120% 90% at 50% 0%, #e6f3ff, transparent 70%) | radial-gradient(120% 90% at 50% 0%, rgb(0 145 255 / .18), transparent 70%) |
| `--k-wash-pink` | radial-gradient(120% 90% at 50% 0%, #fdeafc, transparent 70%) | radial-gradient(120% 90% at 50% 0%, rgb(255 2 240 / .13), transparent 70%) |
| `--k-wash-indigo` | radial-gradient(120% 90% at 50% 0%, #efecff, transparent 70%) | radial-gradient(120% 90% at 50% 0%, rgb(102 71 240 / .24), transparent 70%) |

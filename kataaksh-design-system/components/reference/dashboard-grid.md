---
title: "Dashboard grid"
slug: dashboard-grid
group: Data
origin: measured
summary: "Cards people arrange to watch their work."
related: [card, stat, chart, skeleton, gallery-picker]
---

# Dashboard grid

Cards people arrange to watch their work.

## Styles
- Cards on `--k-bg-app`: `--k-bg-raise`, radius 12, soft border, 16px padding, 12px apart, all 240px high.
- One, two or four columns by the width of the container, with no gap left in the last row.
- Hover: the border darkens and a grip appears left of the title. Others slide aside with a spring.
- Updating: the grid and titles stay, each body turns to a skeleton.

## Usage
### Use
- A space overview, a team page.
### Not for
- A page of marketing features: use **Bento grid**.

## Rules
- **Must** Say how fresh it is, and let people update it.
- **Must** Keep the title in place in every state: loading, empty, failed and full.
- **Should** Put what is late or blocked first.
- **Never** Give cards different background colours.

## Accessibility
- Each grip is a button. The arrow keys move the card, and the new position is read out.

## Edge cases
| Scenario | Fix |
|---|---|
| One card fails | Only that card says so, with Retry |
| Touch screen | The grip is always visible |

## API
| Prop | Type | Default |
|---|---|---|
| `cards` | `DashboardCard[]` | `required` |
| `onMove` | `(id, index) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-app` | #fcfcfc | #0a0a0a |
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-line-soft` | #f0f0f0 | #222222 |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-shadow-raise` | 0 1px 2px rgb(13 21 48 / .05), 0 0 0 1px rgb(0 0 0 / .06) | 0 1px 2px rgb(0 0 0 / .4), 0 0 0 1px rgb(255 255 255 / .08) |

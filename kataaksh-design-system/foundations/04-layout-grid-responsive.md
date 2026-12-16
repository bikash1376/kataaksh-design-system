# 04 · Layout, grid and responsive

Marketing pages breathe; product screens pack tight. Same 4px base.

## Marketing
| | 375 | 768 | 1440 |
|---|---|---|---|
| Side padding | 20px | 32px | auto |
| Content width | 100% | 100% | 1080px |
| Media and grids | 100% | 100% | 1224px |
| Section gap | 80px | 96px | 140px |
| Nav | logo, CTA, menu | logo, CTA, menu | full |

- The hero is **left-aligned** with the product frame underneath it at full content width. Section headings after it are centred.
- Grids go 1 → 2 → 3 columns. Cards in one row share width and height: `repeat(n, minmax(0, 1fr))` with stretch.

## Product
| Part | Size |
|---|---|
| Top bar | 40px |
| App rail | 48px wide, night, 12px radius |
| Sidebar | 232px, collapses under 1024px |
| Task row | 36px |
| View tabs | 36px |
| Control height | 28 compact · 32 default · 40 forms |

## Reflow
- Under 1024px the sidebar becomes a sheet.
- Under 768px a task row keeps name, status and assignee. Priority stays as a bare flag; tags and dates move to the task.
- Boards scroll sideways with 280px columns and snap. The page itself never scrolls sideways.
- Touch targets are 44px even when the visible control is 32px.

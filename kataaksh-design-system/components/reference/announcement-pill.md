---
title: "Announcement pill"
slug: announcement-pill
group: Marketing
origin: measured
summary: "One piece of news above the headline."
related: [navbar]
---

# Announcement pill

One piece of news above the headline.

## Styles
- 30px, full radius, 14px/600, `k-ring-glance` hairline, chevron at the end.

## Usage
### Use
- A launch or an event that is live now.
### Not for
- A category label above the title.

## Rules
- **Must** Link somewhere. Because a pill that does nothing is decoration.
- **Must** Use one per page, and remove it after six weeks.

## Accessibility
- The whole pill is one link.

## Edge cases
| Scenario | Fix |
|---|---|
| No news | Leave it out |

## API
| Prop | Type | Default |
|---|---|---|
| `href` | `string` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-grad-glance` | linear-gradient(45deg, #0091ff, #6647f0 36%, #ff02f0 70%, #fc6d2d) | same |
| `--k-r-full` | 999px | same |

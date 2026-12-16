---
title: "Listing rows"
slug: listing-rows
group: Marketing
origin: measured
summary: "Events, webinars or jobs, one per line."
related: [resource-card, filter-bar, task-row]
---

# Listing rows

Events, webinars or jobs, one per line.

## Styles
- Date or team on the left, title 16px/600, one line of detail, arrow on the right. Hairlines between rows.
- Filters are pills above the list.

## Usage
### Use
- Webinars, events, careers, news.
### Not for
- Things people choose by looks: use **Resource card**.

## Rules
- **Must** The whole row is one link.
- **Must** Show the time zone for anything online.

## Accessibility
- A list. Filters report pressed.

## Edge cases
| Scenario | Fix |
|---|---|
| Nothing coming up | Say so, and link to recordings |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `Listing[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line` | #e8e8e8 | #2a2a2a |
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-ink-3` | #6b6b6b | #939393 |

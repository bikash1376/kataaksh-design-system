---
title: "Pagination"
slug: pagination
group: Navigation
origin: derived
summary: "Moves through numbered pages."
related: [table]
---

# Pagination

Moves through numbered pages.

## Styles
- 32px buttons, current one in `--k-bg-select`.
- The range, "41 to 60 of 120", morphs with Torph.

## Usage
### Use
- Audit logs, invoices, public lists.
### Not for
- Task lists: load more on scroll.

## Rules
- **Must** Show the range: "41–60 of 212".

## Accessibility
- `aria-current="page"` on the current number.

## Edge cases
| Scenario | Fix |
|---|---|
| Two pages or fewer | Previous and Next only |

## API
| Prop | Type | Default |
|---|---|---|
| `page, pages` | `number` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-bg-select` | #eaeaea | #2c2c2c |
| `--k-r-control` | 8px | same |

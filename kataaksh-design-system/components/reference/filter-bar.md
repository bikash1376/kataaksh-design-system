---
title: "Filter bar"
slug: filter-bar
group: Data
origin: derived
summary: "Narrows a list, and shows how."
related: [tag, combobox]
---

# Filter bar

Narrows a list, and shows how.

## Styles
- Full-radius chips, 28px, 1px border. Active: indigo tint with an x.
- Reads as a sentence: "Assignee is Meera".

## Usage
### Use
- Task lists, boards and tables.
### Not for
- Finding one item: use **Command**.

## Rules
- **Must** Show every active filter.
- **Must** Offer Clear next to the chips, with the count of results.
- **Should** Let people save the set as a view.

## Accessibility
- Each chip is a button, with a separate one to remove it.

## Edge cases
| Scenario | Fix |
|---|---|
| Filters hide everything | Empty state with "Clear filters" |

## API
| Prop | Type | Default |
|---|---|---|
| `filters` | `Filter[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-indigo-bg` | #f0f1ff | rgb(102 71 240 / .26) |
| `--k-indigo-tx` | #5a3fd6 | #bba6ff |
| `--k-r-full` | 999px | same |

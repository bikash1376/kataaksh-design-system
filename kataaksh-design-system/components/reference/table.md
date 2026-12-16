---
title: "Table"
slug: table
group: Data
origin: derived
summary: "Rows and columns for comparing."
related: [task-list, pagination]
---

# Table

Rows and columns for comparing.

## Styles
- Header 13px `--k-ink-3`, rows 40px, hairlines between rows only. Numbers right, in tabular figures.

## Usage
### Use
- Members, invoices, usage.
### Not for
- Tasks: use **Task list**.

## Rules
- **Must** Keep the header visible while scrolling.
- **Should** Sort by the column people came for.
- **Never** Stripe the rows.

## Accessibility
- Real `<table>` with `scope` on headers and `aria-sort`.

## Edge cases
| Scenario | Fix |
|---|---|
| Narrow screen | Scroll inside, with the first column fixed |

## API
| Prop | Type | Default |
|---|---|---|
| `columns` | `Column[]` | `required` |
| `rows` | `Row[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-soft` | #f0f0f0 | #222222 |
| `--k-ink-3` | #6b6b6b | #939393 |

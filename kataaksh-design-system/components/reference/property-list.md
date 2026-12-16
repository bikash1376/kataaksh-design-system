---
title: "Property list"
slug: property-list
group: Work
origin: measured
summary: "The fields of one task, each edited where it stands."
related: [sheet, field, key-facts]
---

# Property list

The fields of one task, each edited where it stands.

## Styles
- Rows 40px. Label 132px wide in `--k-ink-2` with a 16px icon. The value is plain text until you point at it.
- Hover: `--k-bg-mute` behind the value, radius 8. No boxes or borders.
- With no value: "Empty" in `--k-ink-3`.
- Status has a tick beside it, to finish in one press.

## Usage
### Use
- Task detail, a customer, a deal.
### Not for
- A form that is sent all at once: use **Field**.
- Facts nobody edits: use **Key facts**.

## Rules
- **Must** Save each change by itself.
- **Must** Keep the order the same on every task.
- **Should** After eight fields, put the rest under "Show more".

## Accessibility
- A `dl`. Each button reads its field and value, such as "Priority: high".

## Edge cases
| Scenario | Fix |
|---|---|
| Can't edit | No hover, no pointer |

## API
| Prop | Type | Default |
|---|---|---|
| `fields` | `Property[]` | `required` |
| `onChange` | `(id, value) => void` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-ink-3` | #6b6b6b | #939393 |
| `--k-bg-mute` | #f0f0f0 | #262626 |
| `--k-r-control` | 8px | same |

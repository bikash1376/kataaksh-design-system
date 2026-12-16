---
title: "Key facts"
slug: key-facts
group: Display
origin: derived
summary: "Field names and their values, in two columns."
related: [split-view, sheet, task-row]
---

# Key facts

Field names and their values, in two columns.

## Styles
- Names 110px wide in `--k-ink-2`, values in ink, 12px between rows, 14px text.

## Usage
### Use
- The top of a task, a person, an order.
### Not for
- Comparing several items: use **Table**.

## Rules
- **Must** Keep the same order on every item.
- **Must** Say "Not set" when a value is empty. Do not hide the row.

## Accessibility
- A description list: `dl`, `dt`, `dd`.

## Edge cases
| Scenario | Fix |
|---|---|
| Long value | Wrap under itself, not under the name |

## API
| Prop | Type | Default |
|---|---|---|
| `items` | `{ name, value }[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-ink-3` | #6b6b6b | #939393 |

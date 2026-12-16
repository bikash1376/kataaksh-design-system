---
title: "Meter"
slug: meter
group: Data
origin: derived
summary: "How much of a limit is used."
related: [progress, stat]
---

# Meter

How much of a limit is used.

## Styles
- 8px bar, radius full. Ink up to 85%, amber above that, red once over.
- The bar grows with Motion. The number beside it morphs with Torph.
- Over the limit, a line marks where the limit was. The text says "9h over".

## Usage
### Use
- Hours, storage, budget, seats.
### Not for
- Work getting done: use **Progress**.

## Rules
- **Must** Show both numbers in words.
- **Must** Say over or near in text too, not only in colour.

## Accessibility
- `role="meter"` with a spoken value: "29 of 32h".

## Edge cases
| Scenario | Fix |
|---|---|
| No limit | Show the amount only, without a bar |

## API
| Prop | Type | Default |
|---|---|---|
| `value, max` | `number` | `required` |
| `unit` | `string` | `n/a` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink-2` | #646464 | #b4b4b4 |
| `--k-high` | #ffba18 | same |
| `--k-blocked-fill` | #e5484d | #f2676b |
| `--k-bg-mute` | #f0f0f0 | #262626 |

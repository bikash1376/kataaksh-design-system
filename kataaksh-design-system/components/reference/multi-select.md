---
title: "Multi-select"
slug: multi-select
group: Inputs
origin: derived
summary: "Picks several people or labels from a known list."
related: [combobox, tag-input, select]
---

# Multi-select

Picks several people or labels from a known list.

## Styles
- Looks like a select, 40px. Shows a small stack and a count: "3 people".
- The list has a search field, a checkbox on each row and Clear all at the bottom.

## Usage
### Use
- Watchers, reviewers, filters with many values.
### Not for
- Values people make up: use **Tag input**.

## Rules
- **Must** Keep the list open while people pick.
- **Must** Show the name when one is picked, the count when there are more.

## Accessibility
- The trigger is named by the label and the current value. Each row says whether it is selected.

## Edge cases
| Scenario | Fix |
|---|---|
| Nobody picked | "Nobody yet", in `--k-ink-3` |

## API
| Prop | Type | Default |
|---|---|---|
| `options` | `Person[]` | `required` |
| `value` | `string[]` | `[]` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
| `--k-bg-raise` | #ffffff | #1c1c1c |
| `--k-blue` | #0091ff | same |

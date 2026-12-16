---
title: "Radio group"
slug: radio-group
group: Selection
origin: derived
summary: "Picks one option when seeing them all helps."
related: [select, segmented-control]
---

# Radio group

Picks one option when seeing them all helps.

## Styles
- 16px circle, ink dot. Label 14px, optional description 13px.

## Usage
### Use
- Two to five options that need explaining.
### Not for
- More than five: use **Select**.

## Rules
- **Must** Preselect the safest option.

## Accessibility
- Arrow keys move inside the group. Tab leaves it.

## Edge cases
| Scenario | Fix |
|---|---|
| Options of very different length | Align the radio to the first line |

## API
| Prop | Type | Default |
|---|---|---|
| `options` | `Option[]` | `required` |

## Tokens
| Token | Light | Dark |
|---|---|---|
| `--k-ink` | #202020 | #eeeeee |
| `--k-line-strong` | #d9d9d9 | #3d3d3d |
